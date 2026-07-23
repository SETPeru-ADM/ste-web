import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    const contentType = request.headers.get("content-type") ?? "";

    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        { ok: false, message: "Formato de solicitud no permitido." },
        { status: 415 }
      );
    }

    const body = await request.json();

    const nombre = limpiarTexto(body.nombre, 100);
    const correo = limpiarTexto(body.correo, 150).toLowerCase();
    const empresa = limpiarTexto(body.empresa, 150);
    const mensaje = limpiarTexto(body.mensaje, 2000);

    // Campo invisible para detectar robots.
    const sitioWeb = limpiarTexto(body.sitioWeb, 200);

    // Momento en que el usuario abrió el formulario.
    const iniciadoEn = Number(body.iniciadoEn);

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