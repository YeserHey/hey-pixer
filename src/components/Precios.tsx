"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const checksLanzamiento = [
  "300 apariciones diarias en pantalla LED",
  "Horario 6am a 12am (18 horas)",
  "Pantalla 3x4 metros full color",
  "Cambios de video cuando necesites",
  "Sin permanencia mínima",
];

const checksEmprendedor = [
  "150 apariciones diarias en pantalla LED",
  "Horario 6am a 12am (18 horas)",
  "Pantalla 3x4 metros full color",
  "Contrato mínimo 3 meses ($450.000)",
  "Pagas $225.000 al iniciar y $225.000 a los 30 días",
];

const checksRegular = [
  "Todo lo del plan lanzamiento",
  "Campaña mensual en Instagram @heypixerls",
  "Tu video como colaboración en redes",
  "Alcance a la audiencia digital de Hey Pixer",
  "Presencia física Y digital simultánea",
  "$50.000 en pauta digital incluida",
];

function Check({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <li className="flex items-start gap-3 text-sm">
      <svg
        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${dark ? "text-[#E8007D]" : "text-[#E8007D]"}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
      </svg>
      <span className={dark ? "text-white/80" : "text-gray-700"}>{text}</span>
    </li>
  );
}

export default function Precios() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="precios" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Encabezado */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#E8007D] font-bold text-sm uppercase tracking-widest mb-3">
            Planes disponibles
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A]">
            Elige tu plan
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-lg mx-auto">
            Pantalla LED sola o con campaña digital incluida. Sin letras chicas.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

          {/* ── PLAN EMPRENDEDOR ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mt-6"
          >
            <div className="absolute -top-4 left-8">
              <span className="bg-[#1A1A1A] text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg tracking-wide uppercase whitespace-nowrap">
                Emprendedor
              </span>
            </div>

            <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
              <div className="px-8 pt-10 pb-8">
                <div className="mb-6">
                  <span className="text-5xl font-black text-[#E8007D] leading-none">
                    $150.000
                  </span>
                  <span className="text-gray-400 font-medium text-base block mt-1">/mes · mínimo 3 meses</span>
                </div>

                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Qué incluye</p>
                <ul className="space-y-3 mb-8">
                  {checksEmprendedor.map((c) => <Check key={c} text={c} />)}
                </ul>

                <a
                  href="#contacto"
                  className="flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-black text-white font-bold py-4 rounded-2xl transition-all hover:scale-105 text-base"
                >
                  Quiero este plan →
                </a>
              </div>

              <div className="bg-gray-50 border-t border-gray-100 px-8 py-3 text-xs text-gray-400 text-center">
                Solo pantalla LED. Contrato mínimo de 3 meses.
              </div>
            </div>
          </motion.div>

          {/* ── PLAN LANZAMIENTO ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative mt-6"
          >
            {/* Badge */}
            <div className="absolute -top-4 left-8">
              <span className="bg-[#E8007D] text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg tracking-wide uppercase whitespace-nowrap">
                Solo 10 cupos
              </span>
            </div>

            <div className="bg-white rounded-3xl border-2 border-[#E8007D] shadow-xl shadow-[#E8007D]/10 overflow-hidden">
              <div className="px-8 pt-10 pb-8">
                {/* Precio */}
                <div className="mb-6">
                  <span className="text-lg text-gray-300 line-through font-semibold block mb-1">
                    $500.000/mes
                  </span>
                  <span className="text-5xl font-black text-[#E8007D] leading-none">
                    $250.000
                  </span>
                  <span className="text-gray-400 font-medium text-base block mt-1">/mes · el primer mes</span>
                </div>

                {/* Checklist */}
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Qué incluye</p>
                <ul className="space-y-3 mb-8">
                  {checksLanzamiento.map((c) => <Check key={c} text={c} />)}
                </ul>

                {/* CTA */}
                <a
                  href="#contacto"
                  className="flex items-center justify-center gap-2 bg-[#E8007D] hover:bg-[#C4006A] text-white font-bold py-4 rounded-2xl shadow-lg shadow-[#E8007D]/25 transition-all hover:scale-105 text-base"
                >
                  Quiero este precio
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>

              {/* Nota */}
              <div className="bg-[#E8007D]/5 border-t border-[#E8007D]/10 px-8 py-3 text-xs text-gray-400 text-center">
                Solo pantalla LED. Precio sube a $500.000 al completar los 10 cupos.
              </div>
            </div>
          </motion.div>

          {/* ── PLAN REGULAR ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative mt-6"
          >
            {/* Badge dorado */}
            <div className="absolute -top-4 left-8">
              <span className="bg-amber-400 text-amber-900 text-xs font-black px-4 py-1.5 rounded-full shadow-lg tracking-wide uppercase whitespace-nowrap">
                Más popular
              </span>
            </div>

            <div className="bg-[#1A1A2E] rounded-3xl shadow-2xl overflow-hidden">
              <div className="px-8 pt-10 pb-8">
                {/* Precio */}
                <div className="mb-6">
                  <span className="text-5xl font-black text-[#E8007D] leading-none">
                    $500.000
                  </span>
                  <span className="text-white/50 font-medium text-base block mt-1">/mes · pantalla + redes sociales</span>
                </div>

                {/* Checklist */}
                <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-4">Qué incluye</p>
                <ul className="space-y-3 mb-8">
                  {checksRegular.map((c) => <Check key={c} text={c} dark />)}
                </ul>

                {/* CTA */}
                <a
                  href="#contacto"
                  className="flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#1A1A2E] font-bold py-4 rounded-2xl transition-all hover:scale-105 text-base"
                >
                  Quiero pantalla + redes
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>

              {/* Nota */}
              <div className="border-t border-white/10 px-8 py-3 text-xs text-white/30 text-center">
                La campaña digital amplifica tu impacto más allá de la pantalla.
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
