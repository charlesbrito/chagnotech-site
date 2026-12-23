import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { ScrollEffects } from "../components/layout/ScrollEffects";
import { HeroSection } from "../components/sections/HeroSection";
import { ManifestoSection } from "../components/sections/ManifestoSection";
import { CapabilitiesSection } from "../components/sections/CapabilitiesSection";
import { ProductSection } from "../components/sections/ProductSection";
import { AboutSection } from "../components/sections/AboutSection";
import { ContactSection } from "../components/sections/ContactSection";

export default function App() {
  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[#f7f7f7] text-[#111] antialiased"
      style={{ fontFamily: '"DM Sans", sans-serif' }}
    >
      <ScrollEffects />
      <Header />
      <main>
        <HeroSection />
        <ManifestoSection />
        <CapabilitiesSection />
        <ProductSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}