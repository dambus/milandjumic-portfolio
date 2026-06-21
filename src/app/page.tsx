import Header from "@/components/Header";
import Hero from "@/components/Hero";
import OmeniSection from "@/components/OmeniSection";
import ProjektiSection from "@/components/ProjektiSection";
import VestineSection from "@/components/VestineSection";
import KontaktSection from "@/components/KontaktSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <OmeniSection />
        <ProjektiSection />
        <VestineSection />
        <KontaktSection />
      </main>
      <Footer />
    </>
  );
}
