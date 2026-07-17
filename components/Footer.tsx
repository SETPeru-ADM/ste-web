export default function Footer() {
  return (
    <footer className="bg-[#07152e] text-white py-10">
      <div className="container grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-extrabold">STE</h3>
          <p className="text-gray-300 mt-3">
            Soluciones Tecnológicas Empresariales
          </p>
          <p className="text-gray-400 mt-2">
            Transformamos la tecnología en valor para tu negocio.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-3">Contacto</h4>
          <p className="text-gray-300">Jirón Manuel Segura 205, Lince</p>
          <p className="text-gray-300">+51 929 389 399</p>
          <p className="text-gray-300">contacto@ste.pe</p>
        </div>

        <div>
          <h4 className="font-bold mb-3">Servicios</h4>
          <p className="text-gray-300">Gobierno TI</p>
          <p className="text-gray-300">Ciberseguridad</p>
          <p className="text-gray-300">Transformación Digital</p>
          <p className="text-gray-300">Infraestructura & Cloud</p>
        </div>
      </div>

      <div className="container border-t border-white/10 mt-8 pt-6 text-sm text-gray-400">
        © 2026 STE - Soluciones Tecnológicas Empresariales. Todos los derechos reservados.
      </div>
    </footer>
  );
}