"use client";

import { motion } from "framer-motion";
import { Droplets, ChevronDown } from "lucide-react";

const stats = [
  { value: "+10", label: "Anos de experiência no agro" },
  { value: "+15", label: "Estados atendidos" },
  { value: "+3 milhões", label: "Hectares atendidos no Brasil" },
  { value: "+15", label: "Revendas parceiras" },
];

export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="/images/Vídeo_de_Pulverizador_para_Adjuvantes.mp4"
          type="video/mp4"
        />
      </video>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25" />

      {/* Content */}
      <div className="container-site relative z-10 flex h-full flex-col justify-center px-8 pb-32 pt-32 md:px-12 lg:px-20">
        {/* Badge com ícone */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm"
        >
          <Droplets size={14} className="text-primary" />
          Adjuvantes Agrícolas
        </motion.span>

        {/* H1 com linha decorativa */}
        <div className="mb-6 flex items-stretch gap-5">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden w-1 origin-top rounded-full bg-primary md:block"
          />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="max-w-[680px] text-[32px] font-extrabold uppercase leading-[1.08] text-white sm:text-[42px] lg:text-[56px]"
          >
            Cada gota da sua
            <br />
            calda no{" "}
            <span className="text-primary">lugar certo.</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-10 max-w-[520px] text-[17px] leading-relaxed text-white/80"
        >
          Adjuvantes que melhoram a absorção, reduzem a deriva e potencializam
          o desempenho da sua pulverização — para você colher mais com menos desperdício.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <a
            href="#produtos"
            className="inline-flex items-center justify-center rounded-md bg-primary px-7 py-3 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-float"
          >
            Ver produtos →
          </a>
          <a
            href="#contato"
            className="text-center text-[15px] font-semibold text-white underline underline-offset-4 transition-colors hover:text-primary"
          >
            Solicitar cotação
          </a>
        </motion.div>
      </div>

      {/* Barra de credibilidade */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-black/40 backdrop-blur-md"
      >
        <div className="container-site flex flex-col items-center justify-center gap-6 py-5 sm:flex-row sm:gap-12 md:gap-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
              className="flex items-center gap-3 text-center sm:text-left"
            >
              <span className="text-[28px] font-extrabold leading-none text-primary">
                {stat.value}
              </span>
              <span className="text-[13px] font-medium uppercase tracking-wider text-white/70">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#diferenciais"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="absolute bottom-24 left-1/2 z-10 -translate-x-1/2 flex-col items-center gap-1 text-white/50 transition-colors hover:text-primary hidden md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
