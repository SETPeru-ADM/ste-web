export default function ContactoPage() {
  return (
    <section className="section bg-[#f8fafc]">
      <div className="container grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-[#0072ce] font-bold uppercase tracking-widest">
            Contacto
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-3 mb-6">
            Hablemos sobre tu próximo proyecto tecnológico
          </h1>
          <p className="text-gray-600 text-lg">
            Completa el formulario o contáctanos directamente para coordinar una
            reunión comercial.
          </p>

          <div className="mt-8 space-y-3">
            <p><strong>Teléfono:</strong> +51 929 389 399</p>
            <p><strong>Correo:</strong> contacto@ste.pe</p>
            <p><strong>Web:</strong> www.ste.pe</p>
            <p><strong>Dirección:</strong> Jirón Manuel Segura 205, Lince</p>
          </div>
        </div>

        <form className="bg-white p-8 rounded-2xl shadow-lg space-y-5">
          <input
            className="w-full border p-4 rounded-lg"
            placeholder="Nombre completo"
            type="text"
          />
          <input
            className="w-full border p-4 rounded-lg"
            placeholder="Correo corporativo"
            type="email"
          />
          <input
            className="w-full border p-4 rounded-lg"
            placeholder="Empresa"
            type="text"
          />
          <textarea
            className="w-full border p-4 rounded-lg"
            placeholder="Cuéntanos qué necesitas"
            rows={5}
          />
          <button className="btn-primary w-full" type="submit">
            Enviar solicitud
          </button>
        </form>
      </div>
    </section>
  );
}