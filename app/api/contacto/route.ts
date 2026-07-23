import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 12_000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

type Intentos = { cantidad: number; reiniciaEn: number };
const intentosPorIp = new Map<string, Intentos>();

function obtenerIp(request: Request): string {
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "desconocida"
  );
}

function excedeLimite(ip: string): boolean {
  const ahora = Date.now();
  const registro = intentosPorIp.get(ip);

  if (!registro || ahora >= registro.reiniciaEn) {
    intentosPorIp.set(ip, {
      cantidad: 1,
      reiniciaEn: ahora + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  registro.cantidad += 1;
  return registro.cantidad > RATE_LIMIT_MAX;
}

function origenPermitido(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  const permitidos = new Set([
    "https://ste.pe",
    "https://www.ste.pe",
    ...(process.env.NODE_ENV === "development"
      ? ["http://localhost:3000", "http://127.0.0.1:3000"]
      : []),
  ]);

  return permitidos.has(origin);
}

async function validarTurnstile(token: string, ip: string): Promise<boolean> {
  const secreto = process.env.TURNSTILE_SECRET_KEY;
  if (!secreto || !token) return false;

  const formulario = new FormData();
  formulario.set("secret", secreto);
  formulario.set("response", token);
  if (ip !== "desconocida") formulario.set("remoteip", ip);

  const respuesta = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: formulario,
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    }
  );

  if (!respuesta.ok) return false;
  const resultado = (await respuesta.json()) as { success?: boolean };
  return resultado.success === true;
}

function limpiarTexto(valor: unknown, maximo: number): string {
  if (typeof valor !== "string") return "";
  return valor.trim().replace(/\s+/g, " ").slice(0, maximo);
}

function escaparHtml(valor: string): string {
  return valor
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    if (!origenPermitido(request)) {
      return NextResponse.json(
        { ok: false, message: "Solicitud no permitida." },
        { status: 403 }
      );
    }

    const contentType = request.headers.get("content-type") ?? "";

    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { ok: false, message: "Formato de solicitud no permitido." },
        { status: 415 }
      );
    }

    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, message: "La solicitud excede el tamaño permitido." },
        { status: 413 }
      );
    }

    const ip = obtenerIp(request);
    if (excedeLimite(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Demasiados intentos. Inténtalo nuevamente en 15 minutos.",
        },
        {
          status: 429,
          headers: { "Retry-After": "900" },
        }
      );
    }

    const textoSolicitud = await request.text();
    if (Buffer.byteLength(textoSolicitud, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, message: "La solicitud excede el tamaño permitido." },
        { status: 413 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(textoSolicitud) as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { ok: false, message: "La solicitud no contiene datos válidos." },
        { status: 400 }
      );
    }

    const nombre = limpiarTexto(body.nombre, 100);
    const correo = limpiarTexto(body.correo, 150).toLowerCase();
    const empresa = limpiarTexto(body.empresa, 150);
    const mensaje = limpiarTexto(body.mensaje, 2000);

    // Campo invisible para detectar robots.
    const sitioWeb = limpiarTexto(body.sitioWeb, 200);

    // Momento en que el usuario abrió el formulario.
    const iniciadoEn = Number(body.iniciadoEn);
    const turnstileToken = limpiarTexto(body.turnstileToken, 2048);

    if (sitioWeb) {
      return NextResponse.json({
        ok: true,
        message: "Solicitud recibida correctamente.",
      });
    }

    if (
      !Number.isFinite(iniciadoEn) ||
      Date.now() - iniciadoEn < 3000 ||
      Date.now() - iniciadoEn > 24 * 60 * 60 * 1000
    ) {
      return NextResponse.json(
        { ok: false, message: "No se pudo validar el formulario." },
        { status: 400 }
      );
    }

    if (!(await validarTurnstile(turnstileToken, ip))) {
      return NextResponse.json(
        {
          ok: false,
          message: "No se pudo completar la verificación de seguridad.",
        },
        { status: 400 }
      );
    }

    if (!nombre || nombre.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Ingresa un nombre válido." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(correo)) {
      return NextResponse.json(
        { ok: false, message: "Ingresa un correo válido." },
        { status: 400 }
      );
    }

    if (!mensaje || mensaje.length < 10) {
      return NextResponse.json(
        { ok: false, message: "El mensaje debe contener al menos 10 caracteres." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const destinatario = process.env.CONTACT_TO;

    if (
      !smtpHost ||
      !smtpPort ||
      !smtpUser ||
      !smtpPass ||
      !destinatario
    ) {
      console.error("Faltan variables SMTP en el servidor.");

      return NextResponse.json(
        {
          ok: false,
          message: "El servicio de contacto no está disponible temporalmente.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Formulario web STE" <${smtpUser}>`,
      to: destinatario,
      replyTo: correo,
      subject: `Nueva solicitud web de ${nombre}`,
      text: [
        "Nueva solicitud recibida desde www.ste.pe",
        "",
        `Nombre: ${nombre}`,
        `Correo: ${correo}`,
        `Empresa: ${empresa || "No indicada"}`,
        "",
        "Mensaje:",
        mensaje,
      ].join("\n"),
      html: `
        <h2>Nueva solicitud desde www.ste.pe</h2>
        <p><strong>Nombre:</strong> ${escaparHtml(nombre)}</p>
        <p><strong>Correo:</strong> ${escaparHtml(correo)}</p>
        <p><strong>Empresa:</strong> ${
          empresa ? escaparHtml(empresa) : "No indicada"
        }</p>
        <p><strong>Mensaje:</strong></p>
        <p>${escaparHtml(mensaje).replace(/\n/g, "<br>")}</p>
      `,
    });

    return NextResponse.json({
      ok: true,
      message: "Gracias. Tu solicitud fue enviada correctamente.",
    });
  } catch (error) {
    console.error("Error al procesar el formulario:", error);

    return NextResponse.json(
      {
        ok: false,
        message:
          "No pudimos enviar tu solicitud. Inténtalo nuevamente o escribe a contacto@ste.pe.",
      },
      { status: 500 }
    );
  }
}
