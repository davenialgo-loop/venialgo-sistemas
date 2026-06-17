"use client";

import Image from "next/image";
import { Phone, Globe, Mail, MapPin } from "lucide-react";

const services = [
  "Software a medida",
  "Punto de venta",
  "Facturación electrónica",
  "Desarrollo web",
  "Integración e-commerce",
];

const quickLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#casos-de-uso", label: "Casos de Uso" },
  { href: "#proceso", label: "Proceso" },
  { href: "#testimonios", label: "Testimonios" },
];

export default function Footer() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contacto" className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/venialgosistemaslogo.png"
                alt="Venialgo Sistemas"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="text-white font-bold text-xl">
                Venialgo <span className="text-primary">Sistemas</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Automatizamos negocios con tecnología que simplifica procesos, aumenta ventas y mejora el control de tu empresa.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/595994686493"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
              >
                <Phone className="w-5 h-5 text-zinc-400 hover:text-primary transition-colors" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Servicios</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#servicios"
                    onClick={(e) => handleClick(e, "#servicios")}
                    className="text-zinc-400 hover:text-white text-sm transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Enlaces rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-zinc-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contacto</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/595994686493"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-zinc-400 hover:text-white text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>0994 686 493</span>
                </a>
              </li>
              <li>
                <a
                  href="https://venialgosistemas.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-zinc-400 hover:text-white text-sm transition-colors"
                >
                  <Globe className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>venialgosistemas.com</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@venialgosistemas.com"
                  className="flex items-center gap-3 text-zinc-400 hover:text-white text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>info@venialgosistemas.com</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-zinc-400 text-sm">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span>Paraguay</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-xs">
            &copy; {new Date().getFullYear()} Venialgo Sistemas. Todos los derechos reservados.
          </p>
          <p className="text-zinc-500 text-xs">
            Automatizamos negocios con tecnología
          </p>
        </div>
      </div>
    </footer>
  );
}
