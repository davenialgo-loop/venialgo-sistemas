"use client";

import { motion } from "framer-motion";
import {
  Store,
  ShoppingBag,
  Pill,
  Wrench,
  Truck,
  UtensilsCrossed,
  Shirt,
  Building2,
} from "lucide-react";

const useCases = [
  {
    id: "supermercados",
    title: "Supermercados",
    description:
      "Gestión completa de inventarios, control de stock por lotes y vencimientos, múltiples cajas y facturación electrónica.",
    icon: Store,
  },
  {
    id: "minimercados",
    title: "Minimercados",
    description:
      "Sistema sencillo pero potente para gestionar ventas, compras y control de stock en tu minimercado.",
    icon: ShoppingBag,
  },
  {
    id: "farmacias",
    title: "Farmacias",
    description:
      "Control de medicamentos por lote y vencimiento, gestión de laboratorios, ventas con receta y facturación.",
    icon: Pill,
  },
  {
    id: "ferreterias",
    title: "Ferreterías",
    description:
      "Administración de catálogo extenso, control de precios por unidad y por mayor, ventas técnicas.",
    icon: Wrench,
  },
  {
    id: "distribuidoras",
    title: "Distribuidoras",
    description:
      "Gestión de pedidos, rutas de entrega, control de flota y facturación electrónica masiva.",
    icon: Truck,
  },
  {
    id: "restaurantes",
    title: "Restaurantes",
    description:
      "Comandas digitales, control de mesas, gestión de cocina e integración con delivery.",
    icon: UtensilsCrossed,
  },
  {
    id: "tiendas",
    title: "Tiendas de ropa",
    description:
      "Control por talles y colores, gestión de temporadas, promociones y ventas online integradas.",
    icon: Shirt,
  },
  {
    id: "comercios",
    title: "Comercios en general",
    description:
      "Solución adaptable a cualquier tipo de comercio. Vendé, controlá y crecé con nosotros.",
    icon: Building2,
  },
];

export default function UseCasesSection() {
  return (
    <section id="casos-de-uso" className="section-padding bg-zinc-50">
      <div className="max-w-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Casos de Uso
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mt-3 mb-4">
            Soluciones para cada rubro
          </h2>
          <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
            Sin importar el tamaño o rubro de tu negocio, tenemos la solución ideal para digitalizar tus operaciones.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={useCase.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: index * 0.08 }}
                className="glass-card p-6 hover:shadow-2xl transition-shadow duration-300 hover:-translate-y-1 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/10 to-primary/10 flex items-center justify-center mb-4 group-hover:from-accent/20 group-hover:to-primary/20 transition-all">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-bold text-dark mb-2">{useCase.title}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">{useCase.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
