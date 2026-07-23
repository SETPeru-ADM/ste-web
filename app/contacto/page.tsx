"use client";

import { FormEvent, useCallback, useState } from "react";
import Turnstile from "../../components/Turnstile";

type EstadoEnvio = "inicial" | "enviando" | "exito" | "error";

export default function ContactoPage() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Campo invisible para detectar robots.
  const [sitioWeb, setSitioWeb] = useState("");

  // Registra cuándo se abrió el formulario.
  const [iniciadoEn, setIniciadoEn] = useState(() => Date.now());

  const [estado, setEstado] = useState<EstadoEnvio>("inicial");
  const [respuesta, setRespuesta] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const actualizarTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  async function enviarFormulario(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (estado === "enviando") return;

    setEstado("enviando");
    setRespuesta("");

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre,
          correo,
          empresa,
          mensaje,
          sitioWeb,
          iniciadoEn,
          turnstileToken,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data.message || "No pudimos enviar tu solicitud."
        );
      }

      setEstado("exito");
      setRespuesta(
        data.message || "Gracias. Tu solicitud fue enviada correctamente."
      );

      // Limpia el formulario después del envío exitoso.
      setNombre("");
      setCorreo("");
      setEmpresa("");
      setMensaje("");
      setSitioWeb("");
      setIniciadoEn(Date.now());
      setTurnstileToken("");
      setTurnstileResetKey((actual) => actual + 1);
    } catch (error) {
      setEstado("error");

      setRespuesta(
        error instanceof Error
          ? error.message
          : "No pudimos enviar tu solicitud. Inténtalo nuevamente o escribe a contacto@ste.pe."
      );
    }
  }

  return (
    <section className="section bg-[#f8fafc]">
      <div className="container grid gap-12 md:grid-cols-2">
        <div>
          <p className="font-bold uppercase tracking-widest text-[#0072ce]">
            Contacto
          </p>

          <h1 className="mt-3 mb-6 text-4xl font-extrabold md:text-6xl">
            Hablemos sobre tu próximo proyecto tecnológico
          </h1>

          <p className="text-lg text-gray-600">
            Completa el formulario o contáctanos directamente para coordinar una
            reunión comercial.
          </p>

          <div className="mt-8 space-y-3">
            <p>
              <strong>Teléfono:</strong>{" "}
              <a href="tel:+51929389399">+51 929 389 399</a>
            </p>

            <p>
              <strong>Correo:</strong>{" "}
              <a href="mailto:contacto@ste.pe">contacto@ste.pe</a>
            </p>

            <p>
              <strong>Web:</strong>{" "}
              <a
                href="https://www.ste.pe"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.ste.pe
              </a>
            </p>

            <p>
              <strong>Dirección:</strong> Jirón Manuel Segura 205, Lince
            </p>
          </div>
        </div>

        <form
          className="space-y-5 rounded-2xl bg-white p-8 shadow-lg"
          onSubmit={enviarFormulario}
        >
          <div>
            <label className="sr-only" htmlFor="nombre">
              Nombre completo
            </label>

            <input
              id="nombre"
              name="nombre"
              className="w-full rounded-lg border p-4"
              placeholder="Nombre completo"
              type="text"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
              value={nombre}
              onChange={(event) => setNombre(event.target.value)}
            />
          </div>

          <div>
            <label className="sr-only" htmlFor="correo">
              Correo corporativo
            </label>

            <input
              id="correo"
              name="correo"
              className="w-full rounded-lg border p-4"
              placeholder="Correo corporativo"
              type="email"
              autoComplete="email"
              maxLength={150}
              required
              value={correo}
              onChange={(event) => setCorreo(event.target.value)}
            />
          </div>

          <div>
            <label className="sr-only" htmlFor="empresa">
              Empresa
            </label>

            <input
              id="empresa"
              name="empresa"
              className="w-full rounded-lg border p-4"
              placeholder="Empresa (opcional)"
              type="text"
              autoComplete="organization"
              maxLength={150}
              value={empresa}
              onChange={(event) => setEmpresa(event.target.value)}
            />
          </div>

          <div>
            <label className="sr-only" htmlFor="mensaje">
              Cuéntanos qué necesitas
            </label>

            <textarea
              id="mensaje"
              name="mensaje"
              className="w-full rounded-lg border p-4"
              placeholder="Cuéntanos qué necesitas"
              rows={5}
              minLength={10}
              maxLength={2000}
              required
              value={mensaje}
              onChange={(event) => setMensaje(event.target.value)}
            />
          </div>

          {/* Campo señuelo antispam: los usuarios no deben completarlo. */}
          <div
            className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
            aria-hidden="true"
          >
            <label htmlFor="sitioWeb">Sitio web</label>

            <input
              id="sitioWeb"
              name="sitioWeb"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={sitioWeb}
              onChange={(event) => setSitioWeb(event.target.value)}
            />
          </div>

          <Turnstile
            onToken={actualizarTurnstileToken}
            resetKey={turnstileResetKey}
          />

          <button
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={estado === "enviando" || !turnstileToken}
          >
            {estado === "enviando" ? "Enviando…" : "Enviar solicitud"}
          </button>

          {respuesta && (
            <div
              className={`rounded-lg border p-4 text-sm ${
                estado === "exito"
                  ? "border-green-200 bg-green-50 text-green-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
              role={estado === "error" ? "alert" : "status"}
              aria-live="polite"
            >
              {respuesta}
            </div>
          )}

          <p className="text-center text-xs text-gray-500">
            La información enviada será utilizada únicamente para responder tu
            solicitud.
          </p>
        </form>
      </div>
    </section>
  );
}
