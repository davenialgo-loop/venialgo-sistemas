"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: "1",
    name: "Carlos Mendoza",
    company: "Supermercado Don Carlos",
    role: "Gerente General",
    content:
      "Implementamos el sistema POS de Venialgo Sistemas en nuestras 3 sucursales. El control de stock en tiempo real y la facturación electrónica nos ahorraron horas de trabajo. Totalmente recomendados.",
    rating: 5,
    initials: "CM",
  },
  {
    id: "2",
    name: "María Fernández",
    company: "Farmacia Santa Rosa",
    role: "Propietaria",
    content:
      "Necesitábamos un sistema que maneje control de lotes y vencimientos. Venialgo nos desarrolló exactamente lo que necesitábamos. El soporte técnico es excelente.",
    rating: 5,
    initials: "MF",
  },
  {
    id: "3",
    name: "Roberto Giménez",
    company: "Ferretería El Constructor",
    role: "Dueño",
    content:
      "Pasamos de tener todo en papel a gestionar el negocio desde una tablet. La sincronización con la tienda online fue un antes y después para nuestras ventas.",
    rating: 5,
    initials: "RG",
  },
  {
    id: "4",
    name: "Laura Villalba",
    company: "Distribuidora Villalba",
    role: "Directora de Operaciones",
    content:
      "El sistema de facturación electrónica nos salvó. Emitimos cientos de comprobantes al día sin errores. La integración con nuestros procesos fue rápida y sin complicaciones.",
    rating: 5,
    initials: "LV",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonios" className="section-padding bg-zinc-50">
      <div className="max-w-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mt-3 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
            La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: index * 0.15 }}
              className="glass-card p-8 hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-zinc-700 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm">{testimonial.name}</p>
                  <p className="text-zinc-500 text-xs">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
