"use client";

import { motion } from "framer-motion";
import { BarChart3, Package, Sprout } from "lucide-react";

const cards = [
  {
    icon: BarChart3,
    title: "Aumento de produtividade",
    text: "Nossos produtos estimulam o desenvolvimento das plantas e os resultados são notados no campo, com aumento real da produtividade e uma melhoria na qualidade das safras.",
  },
  {
    icon: Package,
    title: "Produtos de alto rendimento",
    text: "Produzidos com as melhores tecnologias do mercado e submetidos a rigorosos testes de qualidade, nossos produtos são aprovados por clientes em todo o país.",
  },
  {
    icon: Sprout,
    title: "Responsabilidade Ambiental",
    text: "Para nós é possível ter alto rendimento nas lavouras, sem comprometer a sustentabilidade. Desta forma, só comercializamos produtos que não agridem o meio-ambiente.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-white py-20">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-[700px] text-center"
        >
          <div className="mx-auto mb-4 h-1 w-[60px] rounded-full bg-primary" />
          <h2 className="text-h2 font-extrabold uppercase italic text-navy">
            Quais são os diferenciais
            <br />
            da nossa empresa?
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cards.map((card) => (
            <motion.div key={card.title} variants={item} className="text-left">
              <card.icon
                size={48}
                strokeWidth={1.5}
                className="mb-4 text-navy"
              />
              <h3 className="mb-3 text-h3 font-bold text-primary">
                {card.title}
              </h3>
              <p className="text-body leading-relaxed text-text">
                {card.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
