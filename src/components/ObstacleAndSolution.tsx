import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

const ObstacleAndSolution = () => {
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSolution(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-20 relative overflow-hidden bg-deep-space">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      {/* Destellos espaciales */}
      <div className="absolute inset-0 pointer-events-none">
        <Sparkles className="absolute top-20 left-10 w-8 h-8 text-stellar-cyan/30 animate-pulse" />
        <Sparkles className="absolute top-40 right-20 w-6 h-6 text-cosmic-violet/30 animate-pulse" style={{ animationDelay: '0.5s' }} />
        <Sparkles className="absolute bottom-32 left-1/4 w-7 h-7 text-stellar-cyan/30 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* Título principal */}
          <h2 className="text-4xl md:text-5xl font-bold gradient-text animate-fade-in">
            Tu marca está lista para despegar, pero algo la detiene…
          </h2>

          {/* Obstáculo */}
          <div className="glass rounded-2xl p-8 bg-background/50 border border-muted/20 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <p className="text-xl text-muted-foreground leading-relaxed">
              "Necesito presencia digital rápida y profesional para lanzar mi campaña, 
              pero no puedo perder semanas ni miles de dólares."
            </p>
          </div>

          {/* Solución - Aparece Hynfinite */}
          <div 
            className={`transition-all duration-1000 ${
              showSolution 
                ? 'opacity-100 translate-y-0 blur-0' 
                : 'opacity-0 translate-y-10 blur-md'
            }`}
          >
            <div className="glass rounded-2xl p-10 bg-gradient-to-br from-cosmic-blue/20 to-cosmic-violet/20 border border-stellar-cyan/30 shadow-glow-cyan">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-stellar-cyan/10 rounded-full border border-stellar-cyan/20 mb-6">
                <Sparkles className="w-5 h-5 text-stellar-cyan" />
                <span className="text-sm font-medium text-stellar-cyan">Hynfinite te impulsa</span>
              </div>
              
              <div className="space-y-4 text-lg text-foreground">
                <p className="font-semibold">
                  En Hynfinite, eliminamos los obstáculos que frenan tus ideas.
                </p>
                <p>
                  Te impulsamos con tecnología, diseño y velocidad estratégica.
                </p>
                <p className="text-stellar-cyan font-semibold">
                  No caminas solo: creamos tu lanzamiento, juntos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ObstacleAndSolution;
