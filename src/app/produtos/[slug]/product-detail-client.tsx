"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { MdArrowBack } from "react-icons/md";

import type { Product } from "@/data/products";
import { getIcon } from "@/data/products";

interface Props {
  readonly product: Product;
}

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: "easeOut" },
  }),
};

const CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export default function ProductDetailClient({ product }: Props) {
  const { details } = product;
  return (
    <main className="min-h-screen bg-white pt-20">
      {/* Back link */}
      <div className="container-site py-6">
        <Link
          href="/#produtos"
          className="inline-flex items-center gap-2 text-body font-semibold text-primary transition-colors hover:text-primary-hover"
        >
          <MdArrowBack size={18} />
          Voltar aos produtos
        </Link>
      </div>

      {/* Top section — two columns */}
      <section className="container-site pb-16">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left column — text content */}
          <div className="space-y-8">
            <motion.div
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              <h1 className="mb-6 text-h1 font-extrabold text-navy lg:text-display-mobile">
                {product.name}
              </h1>
              <span className="inline-block rounded-full bg-primary-light px-4 py-1.5 text-small font-semibold text-primary">
                {product.category}
              </span>
            </motion.div>

            <motion.div
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              custom={0.1}
            >
              <h2 className="mb-2 text-caption font-bold uppercase tracking-[0.12em] text-primary">
                Descrição
              </h2>
              <p className="text-body text-text">{details.descricao}</p>
            </motion.div>

            <motion.div
              variants={FADE_UP}
              initial="hidden"
              animate="visible"
              custom={0.2}
            >
              <h2 className="mb-2 text-caption font-bold uppercase tracking-[0.12em] text-primary">
                Recomendações
              </h2>
              <p className="text-body text-text">{details.recomendacoes}</p>
            </motion.div>

            {details.dosagem && (
              <motion.div
                variants={FADE_UP}
                initial="hidden"
                animate="visible"
                custom={0.3}
              >
                <h2 className="mb-2 text-caption font-bold uppercase tracking-[0.12em] text-primary">
                  Dosagem
                </h2>
                {details.dosagem.baixas ? (
                  <ul className="space-y-1 text-body text-text">
                    <li>
                      <strong>Altas vazões:</strong> {details.dosagem.altas};
                    </li>
                    <li>
                      <strong>Baixas vazões:</strong> {details.dosagem.baixas}.
                    </li>
                  </ul>
                ) : (
                  <p className="text-body text-text">{details.dosagem.altas}.</p>
                )}
              </motion.div>
            )}
          </div>

          {/* Right column — product image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center justify-center rounded-xl bg-gradient-to-br from-surface-light to-white p-8 lg:p-12"
          >
            <div className="relative aspect-square w-full max-w-[400px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom section — characteristics */}
      <section className="bg-surface-light py-16">
        <div className="container-site">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center text-caption font-bold uppercase tracking-[0.15em] text-primary"
          >
            Características do Produto
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.08 }}
            className="mx-auto grid max-w-[900px] grid-cols-2 gap-4 sm:grid-cols-3"
          >
            {details.caracteristicas.map((characteristic) => {
              const IconComponent = getIcon(characteristic.icon);
              return (
                <motion.div
                  key={characteristic.label}
                  variants={CARD_VARIANTS}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="flex flex-col items-center gap-3 rounded-lg bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                    <IconComponent size={22} />
                  </div>
                  <span className="text-small font-medium leading-tight text-navy">
                    {characteristic.label}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
