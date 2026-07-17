const services = [
  {
    title: "Gobierno de TI",
    description:
      "Diseño de modelos de gobierno, comités TI, KPIs, COBIT, ITIL, políticas y gestión estratégica tecnológica.",
  },
  {
    title: "Ciberseguridad",
    description:
      "Implementación ISO 27001, gestión de riesgos, continuidad, hardening, seguridad corporativa y cumplimiento.",
  },
  {
    title: "Transformación Digital",
    description:
      "Automatización de procesos, adopción de IA, modernización tecnológica, ERP y eficiencia operativa.",
  },
  {
    title: "Infraestructura & Cloud",
    description:
      "Redes, servidores, nube, virtualización, respaldo, monitoreo, soporte y arquitectura tecnológica.",
  },
  {
    title: "PMO Tecnológica",
    description:
      "Gestión de proyectos, portafolio TI, cronogramas, presupuestos, riesgos, proveedores y reportes ejecutivos.",
  },
  {
    title: "CIO as a Service",
    description:
      "Acompañamiento ejecutivo para empresas que necesitan liderazgo tecnológico estratégico sin contratar un CIO full time.",
  },
];

export default function Services() {
  return (
    <section className="section bg-white">
      <div className="container">
        <div className="max-w-3xl mb-12">
          <p className="text-[#0072ce] font-bold uppercase tracking-widest">
            Servicios
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-3">
            Soluciones tecnológicas para empresas que buscan crecer con seguridad
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-7 rounded-2xl border border-gray-200 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}