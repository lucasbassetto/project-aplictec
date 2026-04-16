"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";

const benefits = [
  "Revolucionando o mercado convencional de Óleos de Laranja no Brasil",
  "Assistência técnica inclusa na compra",
];

const composicao = [
  "5% D-Limoneno",
  "1% Óleo Essencial de Citronela",
];

export default function ProdutoDestaque() {
  return (
    <section className="bg-surface-light py-20">
      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <Image
              src="/images/ESSENCIAL.png"
              alt="AplicTec Essencial"
              width={500}
              height={500}
              className="w-full max-w-[460px] drop-shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="mb-3 inline-block text-caption font-semibold uppercase tracking-[0.15em] text-primary">
              Lançamento 2025
            </span>
            <h2 className="mb-4 text-h1 font-bold text-navy">
              AplicTec Essencial
            </h2>
            <p className="mb-6 text-body text-text">
              Aplic Tec ESSENCIAL chega ao mercado em 2025 para revolucionar o
              mercado convencional de Óleos de Laranja no Brasil. Entregando todas
              as funcionalidades que o produtor rural espera de um produto dessa
              categoria, porém com tecnologia de aplicação adicionada à formulação,
              além de uma combinação com Óleo de Citronela que garante o sucesso do produto.
            </p>

            <ul className="mb-8 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <Check
                    size={20}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  <span className="text-body text-text">{b}</span>
                </li>
              ))}
            </ul>

            {/* Composição Ativa */}
            <div className="mb-6 rounded-lg border border-primary/20 bg-primary-light p-5">
              <h4 className="mb-3 text-caption font-semibold uppercase tracking-[0.15em] text-navy">
                Composição Ativa
              </h4>
              <ul className="space-y-1.5">
                {composicao.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-body font-medium text-navy">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Embalagem */}
            <div className="mb-8 inline-flex items-center gap-3 rounded-lg border border-border bg-white px-5 py-3 shadow-sm">
              <span className="text-[28px] font-extrabold text-primary">5L</span>
              <span className="text-caption font-semibold uppercase tracking-[0.1em] text-text-muted">
                Embalagem
              </span>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-md bg-primary px-7 py-3.5 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-float"
              >
                Solicitar cotação
              </a>
              <a
                href="#"
                className="text-center text-[15px] font-semibold text-accent underline underline-offset-4 transition-colors hover:text-primary"
              >
                Baixar ficha técnica (PDF)
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
