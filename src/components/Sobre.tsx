"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "+10 anos", label: "no agro brasileiro" },
  { value: "+30", label: "culturas atendidas" },
  { value: "+500", label: "produtores confiam" },
];

export default function Sobre() {
  return (
    <section id="sobre" className="bg-white py-20">
      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-lg shadow-md"
          >
            <div className="aspect-[3/4] bg-gradient-to-b from-primary/15 to-surface-light lg:aspect-[3/4]">
              <div className="flex h-full items-center justify-center p-6 text-body text-text-muted">
                Foto: equipe / fazenda / laboratório
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="mb-3 inline-block text-caption font-semibold uppercase tracking-[0.15em] text-primary">
              Quem Somos
            </span>
            <h2 className="mb-6 text-h2 font-bold text-navy">
              Uma marca que planta confiança e colhe resultados.
            </h2>
            <div className="mb-8 space-y-4 text-body text-text">
              <p>
              Somos uma empresa fundada no ano de 2021 em Cianorte - PR. O
              foco da empresa sempre foi melhorar a eficiência da pulverização agrícola através de adjuvantes, produtos à base de D-limoneno + óleos essenciais e serviços de qualidade no campo.
              agrícola através de adjuvantes, produtos à base de D-limoneno +
              óleos essenciais e serviços de qualidade no campo
              </p>
            </div>

            <div className="flex flex-wrap gap-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-h2 font-bold text-navy">{s.value}</div>
                  <div className="text-small text-text">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
