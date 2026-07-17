import Services from "@/components/Services";
import CTA from "@/components/CTA";

export default function ServiciosPage() {
  return (
    <>
      <section className="section bg-[#0a1f44] text-white">
        <div className="container max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Servicios tecnológicos para empresas modernas
          </h1>
          <p className="text-blue-100 text-lg">
            Diseñamos soluciones en gobierno TI, ciberseguridad,
            infraestructura, cloud, PMO y transformación digital.
          </p>
        </div>
      </section>
      <Services />
      <CTA />
    </>
  );
}