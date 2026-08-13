import Link from "next/link";
import STEBackground from "@/components/STEBackground";

const capabilities = [
  "Gobierno de TI y COBIT",
  "Ciberseguridad e ISO 27001",
  "Infraestructura, Cloud y Redes",
  "PMO y Gestión de Proyectos",
  "Continuidad del Negocio y Riesgos",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#061B35] text-white">
      <STEBackground />

      <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-8 py-16 lg:grid-cols-2">
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.45em] text-blue-100">
            Consultoría | Innovación | Resultados
          </p>

          <h1 className="mb-8 max-w-3xl text-4xl font-extrabold leading-[1.05] md:text-5xl lg:text-6xl">
            Transformamos la Tecnología en Valor para tu Negocio 2026
          </h1>

          <p className="mb-10 max-w-2xl text-lg leading-8 text-blue-100">
            Ayudamos a empresas medianas y grandes a fortalecer su Gobierno de
            TI, Ciberseguridad, Infraestructura y Transformación Digital con
            soluciones seguras, escalables y alineadas al negocio.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contacto"
              className="rounded-2xl bg-white px-8 py-4 text-center font-bold text-[#0A1F44] shadow-xl transition hover:-translate-y-1"
            >
              Agenda un Diagnóstico Gratuito
            </Link>

            <Link
              href="/servicios"
              className="rounded-2xl border border-white/40 px-8 py-4 text-center font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              Ver servicios
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">
            Capacidades STE
          </p>

          <div className="grid gap-4">
            {capabilities.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/15 bg-white/10 p-4 font-semibold"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}