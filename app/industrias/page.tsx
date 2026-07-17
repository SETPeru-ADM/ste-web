import Industries from "@/components/Industries";
import CTA from "@/components/CTA";

export default function IndustriasPage() {
  return (
    <>
      <section className="section bg-[#0A1F44] text-white">
        <div className="container max-w-5xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.4em] text-blue-100">
            Industrias
          </p>

          <h1 className="mb-6 text-4xl font-extrabold md:text-6xl">
            Soluciones tecnológicas para sectores de alta exigencia
          </h1>

          <p className="max-w-3xl text-lg leading-8 text-blue-100">
            Acompañamos a organizaciones de banca, retail, transporte,
            telecomunicaciones, gobierno, educación, salud y servicios
            profesionales en sus procesos de modernización tecnológica.
          </p>
        </div>
      </section>

      <Industries />
      <CTA />
    </>
  );
}