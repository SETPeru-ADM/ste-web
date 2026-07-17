import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "STE | Soluciones Tecnológicas Empresariales",
  description:
    "Consultoría en Gobierno de TI, Ciberseguridad, Transformación Digital, Infraestructura, Cloud y PMO para empresas.",
  keywords: [
    "STE",
    "Soluciones Tecnológicas Empresariales",
    "Gobierno TI",
    "Ciberseguridad",
    "ISO 27001",
    "Transformación Digital",
    "Cloud",
    "PMO",
    "Consultoría TI Perú",
  ],
  openGraph: {
    title: "STE | Soluciones Tecnológicas Empresariales",
    description:
      "Transformamos la tecnología en valor para tu negocio.",
    url: "https://www.ste.pe",
    siteName: "STE",
    locale: "es_PE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}