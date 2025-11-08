import { useState, useEffect } from "react";
import { Sparkles, Zap, TrendingUp } from "lucide-react";

const WhyChooseUs = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const pillars = [
    {
      icon: Sparkles,
      title: "Diseño impulsado por IA",
      description: "Tecnología que optimiza creatividad y rendimiento.",
    },
    {
      icon: Zap,
      title: "Velocidad estratégica",
      description: "Lanzamientos rápidos, sin perder calidad.",
    },
    {
      icon: TrendingUp,
      title: "Evolución constante",
      description: "Landings que crecen con tu marca.",
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setExpandedCard(null);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="why-choose-us" className="py-20 relative overflow-hidden bg-deep-space">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-stellar-cyan" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Por qué elegirnos
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Nuestros pilares son la base que nunca cambiará.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className={`flip-card-container ${expandedCard === index ? "expanded" : ""}`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onMouseEnter={() => setExpandedCard(index)}
              onMouseLeave={() => setExpandedCard(null)}
            >
              <div className="flip-card">
                {/* Face 1 - Icon and Title (always visible with low opacity) */}
                <div className="flip-card-face flip-card-front">
                  <div className="flex flex-col items-center justify-center h-full transition-opacity duration-500">
                    <pillar.icon className="w-16 h-16 text-white mb-4" />
                    <h3 className="text-2xl font-bold text-white text-center">
                      {pillar.title}
                    </h3>
                  </div>
                </div>

                {/* Face 2 - Description (white background, hidden by default) */}
                <div className="flip-card-face flip-card-back">
                  <div className="flex flex-col items-center justify-center h-full p-6">
                    <p className="text-space-gray text-center mb-4">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
