"use client";

import { motion } from "framer-motion";

const metrics = [
  { value: "+10", label: "anos de experiência no agro" },
  { value: "+15", label: "estados atendidos" },
  { value: "+3 milhões", label: "hectares atendidos em todo o Brasil" },
  { value: "+15", label: "revendas parceiras" }
];

export default function TrustStrip() {
  return (
    <section className="border-y border-border bg-white py-12">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-0"
        >
          {metrics.map((m, i) => (
            <div key={i} className="flex items-center">
              {i > 0 && (
                <div className="mx-8 hidden h-12 w-px bg-border md:block" />
              )}
              <div className="text-center">
                <div className="text-h1 font-bold text-navy">{m.value}</div>
                <div className="mt-1 text-small text-text">{m.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
