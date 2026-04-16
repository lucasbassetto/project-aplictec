"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Quais regiões vocês atendem?",
    a: "Atendemos produtores em todo o Brasil, com logística otimizada para as principais regiões agrícolas: Centro-Oeste, Sudeste, Sul e MATOPIBA.",
  },
  {
    q: "Qual o prazo médio de entrega?",
    a: "O prazo varia conforme a região e o volume do pedido. Em média, entregamos entre 3 e 7 dias úteis. Para grandes volumes ou períodos de safra, recomendamos fazer o pedido com antecedência.",
  },
  {
    q: "Como funciona a assistência técnica?",
    a: "Todo cliente Aplic Tec tem acesso ao nosso time técnico via WhatsApp e telefone. Oferecemos orientação sobre dosagem, momento ideal de aplicação e compatibilidade com outros insumos.",
  },
  {
    q: "Os produtos são registrados no MAPA?",
    a: "Sim. Todos os nossos produtos possuem registro ativo no Ministério da Agricultura, Pecuária e Abastecimento (MAPA). As fichas técnicas com número de registro estão disponíveis para download.",
  },
  {
    q: "Vocês atendem pequenos produtores?",
    a: "Sim. Trabalhamos com produtores de todos os portes — de pequenas propriedades familiares a grandes fazendas. Nossas condições comerciais e volumes mínimos são flexíveis.",
  },
  {
    q: "Como solicitar uma cotação?",
    a: "Você pode solicitar uma cotação pelo formulário no final desta página, pelo WhatsApp ou pelo e-mail atendimento.aplicte@gmail.com. Nossa equipe responde em até 24 horas.",
  },
  {
    q: "Vocês oferecem condições especiais para safra?",
    a: "Sim. Temos programas de compra antecipada com condições diferenciadas de preço e pagamento alinhadas ao ciclo de safra. Entre em contato para conhecer as opções vigentes.",
  },
  {
    q: "Posso misturar os produtos na mesma calda?",
    a: "Depende do produto. Nossos fertilizantes foliares e adjuvantes são compatíveis com a maioria dos defensivos do mercado, mas recomendamos sempre consultar a ficha técnica ou nosso time de suporte.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="bg-white py-20">
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-h2 font-bold text-navy">Perguntas frequentes</h2>
          <p className="mt-3 text-body text-text">
            Tire suas dúvidas sobre nossos produtos e como trabalhamos.
          </p>
        </motion.div>

        <div className="mx-auto max-w-3xl">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="border-b border-border"
            >
              <button
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="pr-4 text-body-lg font-semibold text-navy">
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="shrink-0"
                >
                  <ChevronDown size={20} className="text-text" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 text-body leading-relaxed text-text">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
