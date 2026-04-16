import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Diferenciais from "@/components/Diferenciais";
import Produtos from "@/components/Produtos";
import ProdutoDestaque from "@/components/ProdutoDestaque";
import Sobre from "@/components/Sobre";
import Depoimentos from "@/components/Depoimentos";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CookieConsent from "@/components/CookieConsent";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Diferenciais />
        <Produtos />
        <ProdutoDestaque />
        <Sobre />
        <Depoimentos />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
      <CookieConsent />
    </>
  );
}
