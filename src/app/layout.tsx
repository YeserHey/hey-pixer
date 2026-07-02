import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Hey! Pixer — Publicidad LED en La Serena",
  description:
    "Pantalla LED 3x4 metros en Av. Cuatro Esquinas 751, La Serena. 324 apariciones por día frente a conductores y peatones. Solo 10 cupos disponibles.",
  openGraph: {
    title: "Hey! Pixer — Publicidad LED en La Serena",
    description:
      "Pantalla LED 3x4 metros en una de las intersecciones más transitadas de La Serena. Tu negocio frente a miles de personas cada día.",
    siteName: "Hey! Pixer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
