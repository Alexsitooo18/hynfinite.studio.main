import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled ? "bg-black/30 backdrop-blur-md shadow-lg border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={scrollToTop}
            className="text-2xl font-bold gradient-text hover:scale-110 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(0,114,255,0.6)]"
          >
            HYNFINITE
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("why-choose-us")}
              className="text-white hover:text-stellar-cyan transition-smooth font-medium"
            >
              Por qué elegirnos
            </button>
            <button
              onClick={() => scrollToSection("processes")}
              className="text-white hover:text-stellar-cyan transition-smooth font-medium"
            >
              Procesos
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-white hover:text-stellar-cyan transition-smooth font-medium"
            >
              Nosotros
            </button>
            <div className="center-box">
              <div className="animated-border-box-glow"></div>
              <button 
                onClick={() => scrollToSection("contact")}
                className="animated-border-box"
              >
                <span className="cta-text">Cotización gratuita</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 animate-fade-in glass rounded-lg p-4">
            <button
              onClick={() => scrollToSection("why-choose-us")}
              className="block w-full text-left text-white hover:text-stellar-cyan transition-smooth font-medium py-2"
            >
              Por qué elegirnos
            </button>
            <button
              onClick={() => scrollToSection("processes")}
              className="block w-full text-left text-white hover:text-stellar-cyan transition-smooth font-medium py-2"
            >
              Procesos
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left text-white hover:text-stellar-cyan transition-smooth font-medium py-2"
            >
              Nosotros
            </button>
            <div className="center-box w-full">
              <div className="animated-border-box-glow"></div>
              <button 
                onClick={() => scrollToSection("contact")}
                className="animated-border-box w-full"
              >
                <span className="cta-text">Cotización gratuita</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
