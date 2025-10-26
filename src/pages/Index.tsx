import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TokenomicsSection from "@/components/TokenomicsSection";
import HowToBuySection from "@/components/HowToBuySection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-inter">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <TokenomicsSection />
      <HowToBuySection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
