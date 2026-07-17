const industries = [
  "Banca y Finanzas",
  "Retail",
  "Educación",
  "Gobierno",
  "Transporte",
  "Telecomunicaciones",
  "Salud",
  "Servicios Profesionales",
];

export default function Industries() {
  return (
    <section className="section bg-white">
      <div className="container">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-10">
          Industrias que atendemos
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((industry) => (
            <div
              key={industry}
              className="p-5 rounded-xl bg-[#0a1f44] text-white font-semibold"
            >
              {industry}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}