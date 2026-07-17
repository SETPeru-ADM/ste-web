import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Industrias", href: "/industrias" },
  { label: "Casos", href: "/casos-de-exito" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-3">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo-ste.png"
            alt="STE - Soluciones Tecnológicas Empresariales"
            width={520}
            height={150}
            priority
            className="h-14 md:h-16 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-[#0A1F44]">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-[#0072CE]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contacto"
          className="hidden lg:inline-flex rounded-2xl bg-[#0072CE] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#005FAE]"
        >
          Solicitar diagnóstico
        </Link>
      </div>
    </header>
  );
}