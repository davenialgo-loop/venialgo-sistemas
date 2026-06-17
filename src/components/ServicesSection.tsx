"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Receipt,
  Globe,
  Link,
  Package,
  DollarSign,
  Users,
  Truck,
  BarChart3,
  Shield,
  Store,
  ClipboardCheck,
  FileText,
  ShoppingBag,
  Database,
} from "lucide-react";

const services = [
  {
    id: "pos",
    title: "Sistema Punto de Venta Completo",
    description:
      "Sistema POS moderno y robusto diseñado para gestionar tu negocio de principio a fin. Control total de ventas, inventario y operaciones.",
    icon: ShoppingCart,
    modules: [
      { name: "Inventarios", icon: Package },
      { name: "Caja y Cobros", icon: DollarSign },
      { name: "Clientes", icon: Users },
      { name: "Proveedores", icon: Truck },
      { name: "Compras", icon: ShoppingBag },
      { name: "Ventas", icon: BarChart3 },
      { name: "Reportes", icon: FileText },
      { name: "Usuarios y Permisos", icon: Shield },
      { name: "Sucursales", icon: Store },
      { name: "Control de Stock", icon: ClipboardCheck },
      { name: "Facturación Electrónica", icon: Receipt },
    ],
  },
  {
    id: "facturacion",
    title: "Facturación Electrónica",
    description:
      "Cumplí con todas las exigencias tributarias. Emití comprobantes electrónicos válidos desde nuestro sistema integrado.",
    icon: Receipt,
    benefits: [
      "Emisión de comprobantes electrónicos",
      "Cumplimiento tributario",
      "Almacenamiento seguro",
      "Integración automática con el sistema",
    ],
  },
  {
    id: "web",
    title: "Desarrollo Web",
    description:
      "Creación de sitios web profesionales, tiendas online y sistemas web a medida para potenciar tu presencia digital.",
    icon: Globe,
    benefits: [
      "Sitios corporativos",
      "Tiendas online",
      "Landing Pages",
      "Catálogos digitales",
      "Sistemas web personalizados",
    ],
  },
  {
    id: "integracion",
    title: "Integración POS + E-commerce",
    description:
      "Sincronizamos tu sistema de venta con tu tienda online. Stock, precios, pedidos y clientes se actualizan automáticamente.",
    icon: Link,
    benefits: [
      "Stock sincronizado en tiempo real",
      "Precios actualizados automáticamente",
      "Pedidos integrados al sistema",
      "Clientes unificados",
      "Reportes centralizados",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="section-padding bg-zinc-50">
      <div className="max-w-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mt-3 mb-4">
            Soluciones completas para tu negocio
          </h2>
          <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
            Desde el punto de venta hasta tu tienda online, ofrecemos todo lo que necesitás
            para digitalizar y potenciar tu empresa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay: index * 0.15 }}
                className="glass-card p-8 hover:shadow-2xl transition-shadow duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="text-xl font-bold text-dark mb-3">{service.title}</h3>
                <p className="text-zinc-600 mb-6 leading-relaxed">{service.description}</p>

                {"modules" in service && service.modules && (
                  <div>
                    <p className="text-sm font-semibold text-dark mb-3">Módulos incluidos:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {service.modules.map((mod) => {
                        const ModIcon = mod.icon;
                        return (
                          <div
                            key={mod.name}
                            className="flex items-center gap-2 text-sm text-zinc-600 bg-zinc-50 rounded-lg px-3 py-2"
                          >
                            <ModIcon className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                            <span>{mod.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {"benefits" in service && service.benefits && (
                  <div className="space-y-2">
                    {service.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-3 text-sm text-zinc-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 border border-primary/10"
        >
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <Database className="w-12 h-12 text-primary" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-dark mb-2">
                Sincronización automática POS + Web
              </h4>
              <p className="text-zinc-600 text-sm leading-relaxed">
                El stock, los precios, los pedidos y los datos de clientes se sincronizan
                automáticamente entre tu sistema de punto de venta y tu página web. Olvidate de
                la doble carga de datos y evitá errores.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
