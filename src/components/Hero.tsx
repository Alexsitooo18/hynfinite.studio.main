import { Button } from "@/components/ui/button";
import { Rocket } from "lucide-react";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-deep-space">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      
      {/* Starfield Effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-stellar-cyan rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-cosmic-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-stellar-cyan rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-cosmic-violet rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-stellar-cyan/20 animate-scale-in">
            <Rocket className="w-4 h-4 text-stellar-cyan" />
            <span className="text-sm font-medium text-stellar-cyan">
              Agencia Digital de Alto Impacto
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight text-cosmic-white">
            Despega tu presencia digital con{" "}
            <span className="gradient-text">HYNFINITE</span>
          </h1>

          <p className="text-xl md:text-2xl text-cosmic-white/80 max-w-3xl mx-auto">
            Creamos landing pages inteligentes, rápidas y visualmente impactantes.
            Diseño + IA + Hosting Gratuito. Todo lo que necesitas para brillar en el universo digital.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button 
              size="lg" 
              onClick={scrollToContact} 
              className="text-lg px-8 bg-cosmic-blue hover:bg-cosmic-blue/90 shadow-glow-cyan hover:shadow-glow-blue transition-smooth"
            >
              Solicitar cotización gratuita
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={scrollToProjects} 
              className="text-lg px-8 border-stellar-cyan text-stellar-cyan hover:bg-stellar-cyan/10"
            >
              Ver proyectos recientes
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
