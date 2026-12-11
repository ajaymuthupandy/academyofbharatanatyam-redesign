import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Lineage from "@/components/Lineage";
import Philosophy from "@/components/Philosophy";
import Spiral from "@/components/Spiral";
import Productions from "@/components/Productions";
import Classes from "@/components/Classes";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <Lineage />
        <Philosophy />
        <Spiral />
        <Productions />
        <Classes />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
