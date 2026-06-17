"use client";

import { motion } from "framer-motion";
import { ArrowRight, Monitor, Smartphone, Tablet } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dark">
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-[128px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-accent text-sm font-medium">
                Automatizamos negocios con tecnología
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Software que impulsa el{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                crecimiento
              </span>{" "}
              de tu negocio
            </h1>

            <p className="text-lg sm:text-xl text-zinc-400 leading-relaxed mb-10 max-w-xl">
              Desarrollamos sistemas de gestión, puntos de venta, facturación electrónica y
              sitios web profesionales totalmente adaptados a tu empresa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="https://wa.me/595994686493?text=Quiero%20solicitar%20una%20demostraci%C3%B3n%20de%20sus%20sistemas"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-base font-semibold transition-all hover:shadow-xl hover:shadow-primary/25"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Solicitar Demostración
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href="https://wa.me/595994686493?text=Hola%2C%20quiero%20consultar%20por%20los%20servicios%20de%20Venialgo%20Sistemas"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-zinc-600 hover:border-primary text-white px-8 py-4 rounded-xl text-base font-semibold transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-1.099-1.004-1.843-2.283-2.06-2.666-.217-.384-.023-.592.163-.785.164-.176.297-.372.446-.558.15-.186.199-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </span>
                Contactar por WhatsApp
              </motion.a>
            </div>

            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-dark"
                  />
                ))}
              </div>
              <p className="text-zinc-500 text-sm">
                <span className="text-white font-semibold">+50 negocios</span> confían en nosotros
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:flex relative"
          >
            <div className="relative w-full aspect-[4/3]">
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary/20 to-accent/10 rounded-2xl border border-white/10 p-6 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-white/60 text-xs ml-2">Sistema POS - Venialgo</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {["Ventas", "Inventario", "Clientes"].map((item) => (
                    <div key={item} className="bg-white/5 rounded-lg p-3 border border-white/5">
                      <p className="text-white/40 text-xs mb-2">{item}</p>
                      <div className="space-y-1.5">
                        <div className="h-1.5 bg-primary/40 rounded-full w-3/4" />
                        <div className="h-1.5 bg-primary/30 rounded-full w-1/2" />
                        <div className="h-1.5 bg-primary/20 rounded-full w-2/3" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 w-48 bg-dark/90 backdrop-blur-sm rounded-xl border border-white/10 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Smartphone className="w-4 h-4 text-primary" />
                  <span className="text-white/60 text-xs">App Móvil</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1 bg-primary/40 rounded-full w-full" />
                  <div className="h-1 bg-primary/30 rounded-full w-3/4" />
                  <div className="h-1 bg-accent/30 rounded-full w-2/3" />
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-44 bg-dark/90 backdrop-blur-sm rounded-xl border border-white/10 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Tablet className="w-4 h-4 text-accent" />
                  <span className="text-white/60 text-xs">Tablet</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1 bg-accent/40 rounded-full w-full" />
                  <div className="h-1 bg-accent/30 rounded-full w-2/3" />
                  <div className="h-1 bg-primary/30 rounded-full w-1/2" />
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-40 bg-dark/90 backdrop-blur-sm rounded-xl border border-white/10 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Monitor className="w-4 h-4 text-green-400" />
                  <span className="text-white/60 text-xs">Web</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1 bg-green-400/40 rounded-full w-full" />
                  <div className="h-1 bg-green-400/30 rounded-full w-4/5" />
                  <div className="h-1 bg-primary/30 rounded-full w-3/5" />
                </div>
              </div>

              <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 text-primary/10" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.5" />
                <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
