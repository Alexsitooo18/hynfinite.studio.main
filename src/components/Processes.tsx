import { useState, useEffect } from "react";
import { Lightbulb, Target, Palette, Code, TestTube, Rocket } from "lucide-react";

const Processes = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const processGroups = [
    {
      title: "Descubrimiento & Estrategia",
      processes: [
        {
          icon: Lightbulb,
          title: "Briefing y descubrimiento",
          description: "Conocemos tu negocio, objetivos y audiencia para crear la estrategia perfecta",
        },
        {
          icon: Target,
          title: "Estrategia y arquitectura",
          description: "Diseñamos la estructura y flujo de tu sitio web para maximizar conversiones",
        },
      ],
    },
    {
      title: "Diseño & Desarrollo",
      processes: [
        {
          icon: Palette,
          title: "Diseño visual (UI + Branding)",
          description: "Creamos una identidad visual única y atractiva para tu marca",
        },
        {
          icon: Code,
          title: "Desarrollo web",
          description: "Convertimos el diseño en un sitio web funcional, rápido y optimizado",
        },
      ],
    },
    {
      title: "Lanzamiento & Optimización",
      processes: [
        {
          icon: TestTube,
          title: "Testing y optimización",
          description: "Probamos cada detalle para garantizar una experiencia perfecta",
        },
        {
          icon: Rocket,
          title: "Lanzamiento y seguimiento",
          description: "Despegamos tu sitio y monitoreamos su rendimiento continuamente",
        },
      ],
    },
  ];

  // Autoplay desactivado según requisitos

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % processGroups.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + processGroups.length) % processGroups.length);
  };

  return (
    <section id="processes" className="py-20 relative overflow-hidden bg-deep-space">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      {/* Partículas flotantes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-1 h-20 bg-gradient-to-b from-stellar-cyan/30 to-transparent top-20 left-10 animate-float"></div>
        <div className="absolute w-1 h-32 bg-gradient-to-b from-cosmic-violet/30 to-transparent top-40 right-20 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute w-1 h-24 bg-gradient-to-b from-cosmic-blue/30 to-transparent bottom-32 left-1/3 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nuestros Procesos
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Metodología probada para crear marcas y sitios web que generan resultados reales
          </p>
        </div>

        {/* Carrusel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Flechas de navegación con estilo neón */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-lg bg-gradient-to-br from-cosmic-blue/30 to-cosmic-violet/30 hover:from-cosmic-blue hover:to-cosmic-violet flex items-center justify-center transition-smooth border-2 border-stellar-cyan hover:shadow-[0_0_20px_rgba(0,114,255,0.6)] active:scale-95"
            aria-label="Anterior"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-lg bg-gradient-to-br from-cosmic-blue/30 to-cosmic-violet/30 hover:from-cosmic-blue hover:to-cosmic-violet flex items-center justify-center transition-smooth border-2 border-stellar-cyan hover:shadow-[0_0_20px_rgba(0,114,255,0.6)] active:scale-95"
            aria-label="Siguiente"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="overflow-hidden px-16">
            <div 
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {processGroups.map((group, groupIndex) => (
                <div key={groupIndex} className="w-full flex-shrink-0 px-4">
                  <h3 className="text-3xl font-bold text-center gradient-text mb-12">
                    {group.title}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    {group.processes.map((process, processIndex) => (
                      <div
                        key={processIndex}
                        className={`rounded-lg p-8 space-y-4 transition-all duration-500 animate-fade-in bg-black/40 backdrop-blur-sm border-2 border-stellar-cyan/30 ${
                          groupIndex === activeSlide ? 'hover:scale-105 hover:shadow-[0_0_25px_rgba(0,114,255,0.5)] hover:border-stellar-cyan' : ''
                        }`}
                        style={{ animationDelay: `${processIndex * 0.2}s` }}
                      >
                        <process.icon className="w-12 h-12 text-cosmic-blue" />
                        <h4 className="text-2xl font-bold text-foreground">{process.title}</h4>
                        <p className="text-muted-foreground">{process.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicadores */}
          <div className="flex justify-center gap-2 mt-8">
            {processGroups.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`w-3 h-3 rounded-full transition-smooth ${
                  index === activeSlide ? "bg-cosmic-blue w-8" : "bg-muted"
                }`}
                aria-label={`Ir a slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Processes;
