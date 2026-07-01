"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const pasos = [
  {
    n: "01",
    titulo: "Reserva tu espacio",
    desc: "Contáctanos y elige tu mes de inicio. Sin permanencia mínima ni letras chicas.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    n: "02",
    titulo: "Producimos tu video",
    desc: "Creamos tu aviso de 10 segundos con tomas profesionales desde $50.000. Tú solo apruebas.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.876v6.248a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    n: "03",
    titulo: "Tu negocio en pantalla",
    desc: "Aparece 324 veces al día frente a conductores y peatones. Monitoreamos que todo funcione.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

function Step({ paso, index }: { paso: (typeof pasos)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative flex flex-col items-center text-center"
    >
      {/* Connector line */}
      {index < pasos.length - 1 && (
        <div className="hidden lg:block absolute top-10 left-[calc(50%+80px)] right-0 h-[2px] bg-gradient-to-r from-[#E8007D]/40 to-[#E8007D]/10" />
      )}

      {/* Icon circle */}
      <div className="relative z-10 w-20 h-20 rounded-2xl bg-[#E8007D] text-white flex items-center justify-center shadow-lg shadow-[#E8007D]/30 mb-6">
        {paso.icon}
        <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-[#E8007D] text-[#E8007D] text-xs font-black flex items-center justify-center">
          {index + 1}
        </span>
      </div>

      <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{paso.titulo}</h3>
      <p className="text-gray-500 leading-relaxed max-w-xs">{paso.desc}</p>
    </motion.div>
  );
}

export default function ComoFunciona() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="como-funciona" className="py-24 bg-[#F2F2F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#E8007D] font-bold text-sm uppercase tracking-widest mb-3">
            Proceso simple
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A]">
            ¿Cómo funciona?
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-xl mx-auto">
            En tres pasos tienes tu marca brillando frente a La Serena.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {pasos.map((paso, i) => (
            <Step key={paso.n} paso={paso} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
