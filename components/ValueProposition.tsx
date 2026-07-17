export default function ValueProposition() {
  return (
    <section className="section bg-[#f8fafc]">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-[#0072ce] font-bold uppercase tracking-widest">
            Propuesta de valor
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-3 mb-6">
            Tecnología alineada al negocio, no solo soporte técnico
          </h2>
          <p className="text-gray-600 leading-relaxed">
            En STE ayudamos a convertir la tecnología en una capacidad
            estratégica. Nuestro enfoque integra gobierno, seguridad,
            continuidad, eficiencia operativa y transformación digital.
          </p>
        </div>

        <div className="grid gap-4">
          {[
            "Reducción de riesgos tecnológicos",
            "Mayor control y visibilidad ejecutiva",
            "Optimización de costos TI",
            "Mejora de continuidad operativa",
            "Alineamiento entre TI y negocio",
          ].map((item) => (
            <div key={item} className="bg-white p-5 rounded-xl border">
              <strong>✓ {item}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}