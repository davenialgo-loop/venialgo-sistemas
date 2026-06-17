"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-dark py-24">
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Llevá tu negocio al siguiente nivel
        </h2>
        <p className="text-lg sm:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Automatizá procesos, vendé más y controlá toda tu operación desde una sola plataforma.
        </p>
        <motion.a
          href="https://wa.me/595994686493?text=Hola%2C%20quiero%20solicitar%20una%20cotizaci%C3%B3n%20personalizada%20para%20mi%20negocio"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-xl text-lg font-semibold transition-all hover:shadow-xl hover:shadow-primary/25"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Solicitar Cotización
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.a>
      </motion.div>
    </section>
  );
}
