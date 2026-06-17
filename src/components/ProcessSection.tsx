"use client";

import { motion } from "framer-motion";
import { Search, Code, Rocket, GraduationCap, LifeBuoy } from "lucide-react";

const steps = [
  {
    id: "analisis",
    step: 1,
    title: "Análisis de necesidades",
    description:
      "Estudiamos tu negocio, identificamos tus procesos y definimos los requisitos exactos de tu sistema.",
    icon: Search,
  },
  {
    id: "desarrollo",
    step: 2,
    title: "Desarrollo personalizado",
    description:
      "Construimos tu solución a medida utilizando tecnologías modernas y las mejores prácticas del mercado.",
    icon: Code,
  },
  {
    id: "implementacion",
    step: 3,
    title: "Implementación",
    description:
      "Instalamos y configuramos el sistema en tu negocio. Migramos tus datos y nos aseguramos de que todo funcione.",
    icon: Rocket,
  },
  {
    id: "capacitacion",
    step: 4,
    title: "Capacitación",
    description:
      "Entrenamos a tu equipo para que aprovechen al máximo todas las funcionalidades del sistema.",
    icon: GraduationCap,
  },
  {
    id: "soporte",
    step: 5,
    title: "Soporte continuo",
    description:
      "Te acompañamos en cada etapa con soporte técnico permanente y actualizaciones constantes.",
    icon: LifeBuoy,
  },
];

export default function ProcessSection() {
  return (
    <section id="proceso" className="section-padding bg-white">
      <div className="max-w-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Metodología
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mt-3 mb-4">
            Cómo trabajamos
          </h2>
          <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
            Un proceso probado que garantiza resultados. Desde el primer contacto hasta el soporte continuo.
          </p>
        </motion.div>

        <div className="relative">
          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: index * 0.15 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-primary flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{step.step}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-dark mb-2">{step.title}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
