const cases = [
  {
    title: "Implementación ISO 27001",
    result: "Fortalecimiento del modelo de seguridad de la información.",
  },
  {
    title: "Gobierno de TI",
    result: "Diseño de políticas, comités, KPIs y modelo de control ejecutivo.",
  },
  {
    title: "Modernización tecnológica",
    result: "Optimización de infraestructura, continuidad y servicios críticos.",
  },
];

export default function CaseStudies() {
  return (
    <section className="section bg-[#f8fafc]">
      <div className="container">
        <p className="text-[#0072ce] font-bold uppercase tracking-widest">
          Casos de éxito
        </p>
        <h2 className="text-3xl md:text-5xl font-extrabold mt-3 mb-10">
          Experiencia aplicada a resultados empresariales
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((item) => (
            <div key={item.title} className="bg-white p-7 rounded-2xl border">
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-600">{item.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}