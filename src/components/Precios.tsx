"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const checks = [
  "Producción del aviso de 10 segundos",
  "Programación y subida a pantalla",
  "324 apariciones diarias garantizadas",
  "18 horas de exposición (6am–12am)",
  "Sin permanencia mínima",
  "Soporte técnico incluido",
];

export default function Precios() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="precios" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#E8007D] font-bold text-sm uppercase tracking-widest mb-3">
            Oferta de lanzamiento
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A]">
            Precio transparente, todo incluido
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative mt-6 bg-white rounded-3xl border-2 border-[#E8007D] shadow-2xl shadow-[#E8007D]/10"
        >
          {/* Badge top — fuera del overflow para que no se corte */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <span className="bg-[#E8007D] text-white text-xs font-black px-5 py-1.5 rounded-full shadow-lg tracking-wide uppercase whitespace-nowrap">
              Solo primeros 10 anunciantes
            </span>
          </div>

          <div className="pt-10 pb-8 px-8 sm:px-12">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
              {/* Pricing */}
              <div className="text-center sm:text-left">
                <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
                  <span className="text-2xl text-gray-300 line-through font-bold">$500.000/mes</span>
                </div>
                <div className="text-6xl font-black text-[#E8007D] leading-none">
                  $250.000
                </div>
                <div className="text-lg text-gray-500 font-medium mt-1">el primer mes</div>
                <p className="mt-3 text-sm text-gray-400">
                  Sin permanencia mínima · Todo incluido
                </p>
                <a
                  href="#contacto"
                  className="mt-6 inline-flex items-center bg-[#E8007D] hover:bg-[#C4006A] text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg shadow-[#E8007D]/30 transition-all hover:scale-105"
                >
                  Quiero este precio
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>

              {/* Checklist */}
              <div className="flex-shrink-0 w-full sm:w-auto sm:max-w-xs">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4">Qué incluye</p>
                <ul className="space-y-3">
                  {checks.map((c) => (
                    <li key={c} className="flex items-start gap-3 text-sm text-gray-700">
                      <svg className="w-5 h-5 text-[#E8007D] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="bg-[#E8007D]/5 border-t border-[#E8007D]/10 px-8 sm:px-12 py-4 text-center text-sm text-gray-500 rounded-b-3xl">
            Precio regular $500.000/mes a partir del segundo mes. Puedes cancelar en cualquier momento.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
