const posts = [
  "Cómo implementar Gobierno de TI en una empresa mediana",
  "ISO 27001: beneficios para la seguridad empresarial",
  "Por qué la continuidad del negocio es clave para TI",
];

export default function BlogPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-10">
          Blog STE
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article key={post} className="p-7 rounded-2xl border">
              <p className="text-sm text-[#0072ce] font-bold mb-3">
                Tecnología empresarial
              </p>
              <h2 className="text-xl font-bold mb-4">{post}</h2>
              <p className="text-gray-600">
                Artículo orientado a líderes empresariales que buscan fortalecer
                su gestión tecnológica.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}