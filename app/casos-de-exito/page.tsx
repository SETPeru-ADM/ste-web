import CaseStudies from "@/components/CaseStudies";
import CTA from "@/components/CTA";

export default function CasosDeExitoPage() {
  return (
    <>
      <section className="section bg-[#0a1f44] text-white">
        <div className="container max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Casos de éxito
          </h1>
          <p className="text-blue-100 text-lg">
            Experiencia aplicada en proyectos de seguridad, gobierno,
            infraestructura y transformación tecnológica.
          </p>
        </div>
      </section>
      <CaseStudies />
      <CTA />
    </>
  );
}