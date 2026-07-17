import Link from "next/link";

export default function CTA() {
  return (
    <section className="section bg-[#0a1f44] text-white text-center">
      <div className="container max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
          ¿Listo para fortalecer la tecnología de tu empresa?
        </h2>
        <p className="text-blue-100 mb-8">
          Agenda una reunión con STE y evaluemos cómo mejorar tu gobierno TI,
          ciberseguridad, infraestructura o transformación digital.
        </p>
        <Link href="/contacto" className="btn-primary bg-white text-[#0a1f44]">
          Solicitar diagnóstico
        </Link>
      </div>
    </section>
  );
}