"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

import { products, categories } from "@/data/products";

export default function Produtos() {
  const [active, setActive] = useState("Todos");

  const filtered =
    active === "Todos"
      ? products
      : products.filter((p) => p.category === active);

  return (
    <section id="produtos" className="bg-white py-20">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-[700px] text-center"
        >
          <span className="mb-3 inline-block text-caption font-semibold uppercase tracking-[0.15em] text-primary">
            Nosso Portfólio
          </span>
          <h2 className="text-display-mobile font-extrabold text-navy lg:text-display">
            Soluções para cada fase da sua lavoura.
          </h2>
          <p className="mt-4 text-body-lg text-text">
            Uma linha completa de insumos agrícolas desenvolvida para maximizar
            produtividade e proteger seu investimento.
          </p>
        </motion.div>

        <div className="scrollbar-hide mb-10 flex flex-nowrap gap-3 overflow-x-auto pb-2 md:flex-wrap md:justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-all ${
                active === cat
                  ? "bg-primary text-white"
                  : "border border-navy/20 text-navy hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <Link
                  href={`/produtos/${product.slug}`}
                  className="group relative block cursor-pointer overflow-hidden rounded-md border border-border bg-white transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
                >
                  <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-surface-light to-white">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="mb-2 text-body-lg font-semibold text-navy">
                      {product.name}
                    </h3>
                    <p className="mb-4 text-body text-text">
                      {product.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary transition-all duration-200 group-hover:gap-2.5">
                      Ver detalhes
                      <span className="transition-transform duration-200 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
