import { Facebook, Instagram } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 animate-fade-in relative bg-deep-space">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo y descripción */}
          <div className="md:col-span-1">
            <button 
              onClick={scrollToTop}
              className="text-2xl font-bold gradient-text mb-4 hover:scale-110 transition-smooth"
            >
              HYNFINITE
            </button>
            <p className="text-white/80 mb-4">
              Creamos experiencias web con IA y hosting gratuito, entregadas en tiempo récord.
            </p>
          </div>

          {/* Enlaces del menú */}
          <div className="md:col-span-2 grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4">Navegación</h4>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => scrollToSection("why-choose-us")}
                    className="text-white/80 hover:text-stellar-cyan transition-smooth text-left"
                  >
                    Por qué elegirnos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("processes")}
                    className="text-white/80 hover:text-stellar-cyan transition-smooth text-left"
                  >
                    Procesos
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("about")}
                    className="text-white/80 hover:text-stellar-cyan transition-smooth text-left"
                  >
                    Nosotros
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection("contact")}
                    className="text-white/80 hover:text-stellar-cyan transition-smooth text-left"
                  >
                    Cotización gratuita
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Síguenos</h4>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white/5 border border-stellar-cyan/30 flex items-center justify-center hover:bg-stellar-cyan hover:border-stellar-cyan hover:shadow-[0_0_15px_rgba(0,180,255,0.6)] transition-smooth"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6 text-white" />
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61577920316135"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white/5 border border-stellar-cyan/30 flex items-center justify-center hover:bg-stellar-cyan hover:border-stellar-cyan hover:shadow-[0_0_15px_rgba(0,180,255,0.6)] transition-smooth"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Text */}
        <div className="border-t border-white/10 pt-8">
          <p className="text-white/60 text-sm text-center">
            Diseñado con 🤍 por Hynfinite
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
