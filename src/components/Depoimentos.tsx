"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    text: "Desde que comecei a usar os foliares da Aplic Tec, a produtividade da minha soja subiu consistentemente. E o suporte técnico deles é o melhor que já tive.",
    name: "João Carlos M.",
    info: "Produtor de soja · Lucas do Rio Verde, MT",
  },
  {
    text: "O que me ganhou foi a entrega no prazo. No meio da safra, qualquer atraso custa caro. Com a Aplic Tec, nunca tive problema.",
    name: "Ana Paula R.",
    info: "Cooperativa · Londrina, PR",
  },
  {
    text: "Preço justo, produto de qualidade e uma equipe que entende de agro de verdade. Recomendo para qualquer produtor que quer resultado.",
    name: "Roberto S.",
    info: "Produtor de milho e café · Patrocínio, MG",
  },
];

export default function Depoimentos() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="bg-surface-light py-20">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-h2 font-bold text-navy">
            Quem planta com a Aplic Tec, colhe resultados.
          </h2>
          <p className="mt-3 text-body text-text">
            Veja o que nossos clientes dizem sobre trabalhar com a gente.
          </p>
        </motion.div>

        {/* Desktop: 3 cards */}
        <div className="hidden gap-6 lg:grid lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-lg border border-border bg-white p-8"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="mb-5 italic text-body text-text">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-[15px] font-bold text-primary">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold text-navy">
                      {t.name}
                    </div>
                    <div className="text-small text-text">{t.info}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="lg:hidden">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.3 }}
                className="rounded-lg border border-border bg-white p-8"
              >
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="mb-5 italic text-body text-text">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div className="border-t border-border pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-[15px] font-bold text-primary">
                      {testimonials[current].name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-[15px] font-semibold text-navy">
                        {testimonials[current].name}
                      </div>
                      <div className="text-small text-text">
                        {testimonials[current].info}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary"
              aria-label="Anterior"
            >
              <ChevronLeft size={20} className="text-navy" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    i === current ? "bg-primary" : "bg-border"
                  }`}
                  aria-label={`Depoimento ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary"
              aria-label="Próximo"
            >
              <ChevronRight size={20} className="text-navy" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
