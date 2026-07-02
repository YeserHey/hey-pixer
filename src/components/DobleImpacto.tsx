"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

function IconoPantalla() {
  return (
    <svg className="w-12 h-12 text-[#E8007D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function IconoInstagram() {
  return (
    <svg className="w-12 h-12 text-[#E8007D]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export default function DobleImpacto() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-[#1A1A2E] py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Encabezado */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Más que una pantalla LED
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            El único espacio publicitario de La Serena que te pone en la calle Y en redes sociales al mismo tiempo
          </p>
        </motion.div>

        {/* 3 columnas */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6 md:gap-4 mb-10">

          {/* Card izquierda — En la calle */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
          >
            <div className="flex justify-center mb-5">
              <IconoPantalla />
            </div>
            <h3 className="text-xl font-black text-white mb-3">En la calle</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              300 apariciones diarias en pantalla LED 3×4 metros. Conductores y peatones te ven en cada luz roja de Cuatro Esquinas.
            </p>
            <span className="inline-block bg-[#E8007D] text-white text-xs font-black px-4 py-1.5 rounded-full tracking-wide uppercase">
              18 hrs al día
            </span>
          </motion.div>

          {/* Columna central — símbolo + */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="flex flex-col items-center justify-center py-4 md:py-0 md:px-4"
          >
            <span className="text-7xl md:text-8xl font-black text-[#E8007D] leading-none">+</span>
            <span className="text-white/30 text-xs font-bold uppercase tracking-widest mt-2">plan regular</span>
          </motion.div>

          {/* Card derecha — En redes */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
          >
            <div className="flex justify-center mb-5">
              <IconoInstagram />
            </div>
            <h3 className="text-xl font-black text-white mb-3">En redes sociales</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Campaña mensual de $50.000 en pauta pagada publicada desde @heypixerls. Tu video llega a miles de personas en La Serena.
            </p>
            <span className="inline-block bg-amber-400 text-amber-900 text-xs font-black px-4 py-1.5 rounded-full tracking-wide uppercase">
              720+ seguidores
            </span>
          </motion.div>

        </div>

        {/* Banner inferior magenta */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="bg-[#E8007D] rounded-2xl px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-white font-bold text-lg text-center sm:text-left">
            Todo esto por $500.000/mes — Sin permanencia mínima
          </p>
          <a
            href="#contacto"
            className="flex-shrink-0 bg-white hover:bg-gray-100 text-[#E8007D] font-black px-7 py-3 rounded-full transition-all hover:scale-105 whitespace-nowrap"
          >
            Quiero este plan →
          </a>
        </motion.div>

      </div>
    </section>
  );
}
