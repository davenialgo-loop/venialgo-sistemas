import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BodyEvents from "@/components/BodyEvents";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Venialgo Sistemas - Software que impulsa el crecimiento de tu negocio",
  description:
    "Desarrollamos sistemas de gestión, puntos de venta, facturación electrónica y sitios web profesionales totalmente adaptados a tu empresa.",
  keywords: [
    "software a medida",
    "punto de venta",
    "facturación electrónica",
    "desarrollo web",
    "sistemas de gestión",
    "POS",
    "e-commerce",
    "Paraguay",
  ],
  icons: {
    icon: "/venialgosistemaslogo.png",
  },
  openGraph: {
    title: "Venialgo Sistemas - Software que impulsa tu negocio",
    description:
      "Desarrollamos sistemas de gestión, puntos de venta, facturación electrónica y sitios web profesionales.",
    url: "https://venialgosistemas.com",
    siteName: "Venialgo Sistemas",
    locale: "es_PY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} scroll-smooth`}>
      <BodyEvents>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </BodyEvents>
    </html>
  );
}
