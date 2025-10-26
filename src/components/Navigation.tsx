import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("hero")}>
            <img src="https://btcbulltoken.com/assets/images/svg-icons/logo.png" alt="BTC Bull Token" className="h-12 w-12" />
            <span className="font-bebas text-2xl tracking-wide">BTC BULL</span>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <button onClick={() => scrollToSection("staking")} className="nav-link">
              Staking
            </button>
            <button onClick={() => scrollToSection("about")} className="nav-link">
              About
            </button>
            <button onClick={() => scrollToSection("how-to-buy")} className="nav-link">
              How To Buy
            </button>
            <button onClick={() => scrollToSection("tokenomics")} className="nav-link">
              Tokenomics
            </button>
            <button onClick={() => scrollToSection("faq")} className="nav-link">
              FAQs
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground relative">
              <img src="https://btcbulltoken.com/assets/images/svg-icons/btn-outline-bg.svg" alt="btn-bg" className="absolute inset-0 w-full h-full object-cover" />
              <span className="relative z-10">Whitepaper</span>
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold relative">
              <img src="https://btcbulltoken.com/assets/images/svg-icons/button-bg.svg" alt="btn-bg" className="absolute inset-0 w-full h-full object-cover" />
              <span className="relative z-10">Buy Now</span>
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">EN</span>
              <svg width="14" height="22" viewBox="0 0 25 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.2647 0.291485L12.4989 10.6523L1.73306 0.291485C1.54072 0.105981 1.2825 0.00212646 1.01361 0.00212646C0.744727 0.00212646 0.48651 0.105981 0.294168 0.291485C0.201033 0.381577 0.127042 0.48911 0.0765298 0.607788C0.0260178 0.726466 0 0.853902 0 0.982632C0 1.11136 0.0260178 1.2388 0.0765298 1.35748C0.127042 1.47615 0.201033 1.58369 0.294168 1.67378L11.7471 12.6981C11.9483 12.8917 12.218 13 12.4989 13C12.7798 13 13.0495 12.8917 13.2507 12.6981L24.7036 1.67591C24.7974 1.58575 24.872 1.47795 24.9229 1.35888C24.9738 1.23981 25 1.11187 25 0.982632C25 0.85339 24.9738 0.725457 24.9229 0.606386C24.872 0.487314 24.7974 0.379517 24.7036 0.289357C24.5113 0.103853 24.2531 0 23.9842 0C23.7153 0 23.4571 0.103853 23.2647 0.289357V0.291485Z" fill="#FFC700"></path>
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://t.me/BTC_Bull_Token" target="_blank" rel="noopener noreferrer">
                <img src="https://btcbulltoken.com/assets/images/telegram.svg" alt="telegram" className="w-6 h-6" />
              </a>
              <a href="https://x.com/BTCBULL_TOKEN" target="_blank" rel="noopener noreferrer">
                <img src="https://btcbulltoken.com/assets/images/twitter.svg" alt="twitter" className="w-6 h-6" />
              </a>
            </div>
          </div>

          <button
            className="lg:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden pb-6 space-y-4 animate-fade-in">
            <button onClick={() => scrollToSection("about")} className="block nav-link py-2">
              About
            </button>
            <button onClick={() => scrollToSection("tokenomics")} className="block nav-link py-2">
              Tokenomics
            </button>
            <button onClick={() => scrollToSection("how-to-buy")} className="block nav-link py-2">
              How To Buy
            </button>
            <button onClick={() => scrollToSection("faq")} className="block nav-link py-2">
              FAQs
            </button>
            <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Whitepaper
            </Button>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
              Buy Now
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
