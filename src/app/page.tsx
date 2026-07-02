import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ComoFunciona from "@/components/ComoFunciona";
import TienesVideo from "@/components/TienesVideo";
import DobleImpacto from "@/components/DobleImpacto";
import Precios from "@/components/Precios";
import PorQueFunciona from "@/components/PorQueFunciona";
import Contacto from "@/components/Contacto";
import Footer from "@/components/Footer";
import WaBtn from "@/components/WaBtn";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ComoFunciona />
        <TienesVideo />
        <DobleImpacto />
        <Precios />
        <PorQueFunciona />
        <Contacto />
      </main>
      <Footer />
      <WaBtn />
    </>
  );
}
