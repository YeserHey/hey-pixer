"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

const WA_URL =
  "https://wa.me/56947304851?text=Hola%20Hey!%20Pixer%2C%20quiero%20informaci%C3%B3n%20sobre%20el%20espacio%20publicitario%20en%20pantalla%20LED";

type Estado = "idle" | "sending" | "ok" | "error";

export default function Contacto() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [estado, setEstado] = useState<Estado>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEstado("sending");
    setError("");
    const fd = new FormData(e.currentTarget);
    const body = {
      nombre: fd.get("nombre"),
      negocio: fd.get("negocio"),
      telefono: fd.get("telefono"),
      email: fd.get("email"),
      mensaje: fd.get("mensaje"),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Error al enviar");
      setEstado("ok");
    } catch {
      setEstado("error");
      setError("Hubo un problema al enviar. Escríbenos directo por WhatsApp.");
    }
  }

  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#E8007D] font-bold text-sm uppercase tracking-widest mb-3">
            Cupos limitados
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A]">
            Reserva tu espacio
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-lg mx-auto">
            Completa el formulario o escríbenos por WhatsApp. Te respondemos antes de 24 horas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {estado === "ok" ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-black text-[#1A1A1A] mb-2">¡Solicitud enviada!</h3>
                <p className="text-gray-500">
                  Te contactamos antes de 24 horas para coordinar todo.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Campo name="nombre" label="Tu nombre *" placeholder="Ej: María González" required />
                  <Campo name="negocio" label="Nombre del negocio *" placeholder="Ej: Restaurante El Sol" required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Campo name="telefono" label="Teléfono *" placeholder="+56 9 XXXX XXXX" required type="tel" />
                  <Campo name="email" label="Email *" placeholder="correo@ejemplo.cl" required type="email" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Mensaje <span className="text-gray-400 font-normal">(opcional)</span>
                  </label>
                  <textarea
                    name="mensaje"
                    rows={4}
                    placeholder="¿Alguna pregunta o algo que quieras contarnos?"
                    className="w-full rounded-xl border border-gray-200 bg-[#F2F2F5] px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E8007D] focus:border-transparent resize-none transition"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2">{error}</p>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={estado === "sending"}
                    className="flex-1 bg-[#E8007D] hover:bg-[#C4006A] disabled:opacity-60 text-white font-bold py-4 rounded-full text-base transition-all hover:scale-105 shadow-lg shadow-[#E8007D]/20"
                  >
                    {estado === "sending" ? "Enviando…" : "Enviar solicitud"}
                  </button>
                  <a
                    href={WA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold py-4 rounded-full text-base transition-all hover:scale-105"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </motion.div>

          {/* Info lateral */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-[#F2F2F5] rounded-2xl p-6">
              <h3 className="font-bold text-[#1A1A1A] mb-4">Información de contacto</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-[#E8007D] text-lg">📍</span>
                  Av. Cuatro Esquinas 751, La Serena
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#E8007D] text-lg">📱</span>
                  <a href="tel:+56947304851" className="hover:text-[#E8007D]">+56 9 4730 4851</a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#E8007D] text-lg">✉️</span>
                  <a href="mailto:heypixerls@gmail.com" className="hover:text-[#E8007D]">heypixerls@gmail.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-[#E8007D] text-lg">📸</span>
                  <a href="https://instagram.com/heypixerls" target="_blank" rel="noopener noreferrer" className="hover:text-[#E8007D]">@heypixerls</a>
                </li>
              </ul>
            </div>

            <div className="bg-[#E8007D]/5 border border-[#E8007D]/20 rounded-2xl p-6">
              <div className="text-3xl mb-2">⚡</div>
              <h4 className="font-bold text-[#1A1A1A] mb-2">Oferta limitada</h4>
              <p className="text-sm text-gray-600">
                Solo quedan <strong className="text-[#E8007D]">20 cupos</strong> a precio de lanzamiento. Una vez agotados, el precio vuelve a $500.000/mes.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Campo({
  name,
  label,
  placeholder,
  required,
  type = "text",
}: {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-gray-200 bg-[#F2F2F5] px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E8007D] focus:border-transparent transition"
      />
    </div>
  );
}
