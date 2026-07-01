"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const razones = [
  {
    emoji: "🚦",
    titulo: "Luz roja = atención garantizada",
    desc: "Los conductores están detenidos y sin dónde mirar. Tu marca es lo primero que ven durante los segundos de espera.",
  },
  {
    emoji: "☀️",
    titulo: "Visible de día y de noche",
    desc: "Pantalla LED de alta resolución con brillo ajustable, visible desde más de 50 metros en cualquier condición.",
  },
  {
    emoji: "🕐",
    titulo: "18 horas de exposición diaria",
    desc: "Llega a quienes van al trabajo, salen a almorzar y vuelven a casa. De 6am a 12am, sin interrupciones.",
  },
];

function Card({ r, index }: { r: (typeof razones)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all"
    >
      <div className="text-4xl mb-5">{r.emoji}</div>
      <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{r.titulo}</h3>
      <p className="text-gray-500 leading-relaxed">{r.desc}</p>
    </motion.div>
  );
}

export default function PorQueFunciona() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 bg-[#F2F2F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#E8007D] font-bold text-sm uppercase tracking-widest mb-3">
            Por qué es efectivo
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A]">
            Por qué funciona
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {razones.map((r, i) => (
            <Card key={r.titulo} r={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
