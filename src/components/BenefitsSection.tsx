"use client";

import { motion } from "framer-motion";
import {
  Code,
  HeadphonesIcon,
  Cpu,
  FileCheck,
  Expand,
  LayoutDashboard,
} from "lucide-react";

const benefits = [
  {
    id: "medida",
    title: "Desarrollo a medida",
    description:
      "Creamos soluciones exactamente para tu negocio. Nada de plantillas genéricas ni funcionalidades que no usás.",
    icon: Code,
  },
  {
    id: "soporte",
    title: "Soporte técnico",
    description:
      "Asistencia permanente cuando la necesités. Resolvemos problemas de forma rápida y eficiente.",
    icon: HeadphonesIcon,
  },
  {
    id: "tecnologia",
    title: "Tecnología moderna",
    description:
      "Utilizamos las tecnologías más avanzadas del mercado para garantizar rendimiento, seguridad y escalabilidad.",
    icon: Cpu,
  },
  {
    id: "facturacion",
    title: "Facturación electrónica integrada",
    description:
      "Emití comprobantes electrónicos válidos directamente desde tu sistema, sin pasos adicionales ni complicaciones.",
    icon: FileCheck,
  },
  {
    id: "escalable",
    title: "Escalable para cualquier negocio",
    description:
      "Desde un pequeño comercio hasta una cadena de sucursales. Nuestros sistemas crecen con tu negocio.",
    icon: Expand,
  },
  {
    id: "integracion",
    title: "Integración completa",
    description:
      "Todos tus sistemas conectados: POS, facturación electrónica, web y e-commerce en una sola plataforma.",
    icon: LayoutDashboard,
  },
];

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="section-padding bg-white">
      <div className="max-w-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Ventajas
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mt-3 mb-4">
            ¿Por qué elegir Venialgo Sistemas?
          </h2>
          <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
            Nos diferenciamos por nuestro compromiso con la calidad, la innovación y el éxito de tu negocio.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: index * 0.12 }}
                className="group p-6 rounded-2xl border border-zinc-200 hover:border-primary/30 transition-shadow duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-accent/20 transition-all">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-dark mb-2">{benefit.title}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
