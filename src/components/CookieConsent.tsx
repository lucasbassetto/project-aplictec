"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookie-consent");
    if (!accepted) {
      const timer = setTimeout(() => setShow(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "true");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-[45] bg-accent px-6 py-4"
        >
          <div className="container-site flex flex-col items-center gap-4 md:flex-row md:justify-between">
            <p className="text-center text-small text-white md:text-left">
              Este site utiliza cookies para melhorar sua experiência de
              navegação. Ao continuar navegando, você concorda com nossa{" "}
              <a href="#" className="underline hover:text-primary">
                Política de Privacidade
              </a>
              .
            </p>
            <div className="flex shrink-0 gap-3">
              <button
                onClick={accept}
                className="rounded-md bg-primary px-5 py-2.5 text-small font-semibold text-white transition-all hover:bg-primary-hover"
              >
                Aceitar
              </button>
              <button className="text-small font-semibold text-white underline underline-offset-4 hover:text-primary">
                Configurar cookies
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
