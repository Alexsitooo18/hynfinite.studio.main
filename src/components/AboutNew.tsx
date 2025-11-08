import { Rocket, Sparkles } from "lucide-react";

const AboutNew = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden bg-deep-space">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      {/* Partículas animadas mejoradas */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full animate-float ${
              i % 3 === 0 ? 'w-2 h-2 bg-stellar-cyan/60' : 
              i % 3 === 1 ? 'w-1.5 h-1.5 bg-cosmic-blue/50' : 
              'w-1 h-1 bg-cosmic-violet/40'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 5}s`,
              boxShadow: i % 2 === 0 ? '0 0 10px rgba(0,180,255,0.6)' : '0 0 8px rgba(122,62,255,0.5)'
            }}
          />
        ))}
        {/* Ondas de datos */}
        <div className="absolute bottom-0 left-0 w-full h-32 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,50 Q300,10 600,50 T1200,50 L1200,120 L0,120 Z" fill="url(#wave-gradient)" className="animate-pulse" />
            <defs>
              <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0072FF" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#7A3EFF" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#00B4FF" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Lado izquierdo - Contenido de texto */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-stellar-cyan/20 mb-4">
              <Sparkles className="w-5 h-5 text-stellar-cyan" />
              <span className="text-sm font-medium text-white">El impulso detrás del diseño</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              El Pulso de Hynfinite
            </h2>

            <div className="space-y-4 text-lg text-white/90">
              <p>
                Somos <span className="text-stellar-cyan font-semibold">Hynfinite</span>, un equipo apasionado por el diseño, 
                la tecnología y las historias que inspiran.
              </p>
              <p>
                Nos mueve ver cómo una idea se transforma en un proyecto real que despega y conecta.
              </p>
              <p className="text-xl font-semibold text-stellar-cyan">
                Creemos que el futuro pertenece a quienes se atreven a lanzar.
              </p>
              <p>
                Nosotros solo te damos el impulso.
              </p>
            </div>

            <button className="mt-8 px-8 py-4 rounded-lg border-2 border-stellar-cyan text-white font-semibold hover:bg-stellar-cyan/20 transition-smooth flex items-center gap-2 group shadow-[0_0_20px_rgba(0,180,255,0.4)] hover:shadow-[0_0_30px_rgba(0,180,255,0.7)]">
              Conoce nuestra misión
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          {/* Lado derecho - Animación de cohete */}
          <div className="relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Cohete central animado */}
              <div className="relative z-10 flex justify-center">
                <div className="animate-float">
                  <Rocket className="w-40 h-40 text-stellar-cyan" />
                  {/* Propulsores */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-24 bg-gradient-to-b from-stellar-cyan/50 via-cosmic-blue/30 to-transparent blur-sm animate-pulse"></div>
                </div>
              </div>

              {/* Línea de energía ascendente */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-transparent via-stellar-cyan/50 to-transparent animate-pulse"></div>

              {/* Círculos de energía */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-stellar-cyan/20 rounded-full animate-ping"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-cosmic-blue/30 rounded-full animate-pulse"></div>

              {/* Brillos espaciales */}
              <Sparkles className="absolute top-10 right-10 w-6 h-6 text-white/50 animate-pulse" />
              <Sparkles className="absolute bottom-20 left-10 w-8 h-8 text-stellar-cyan/50 animate-pulse" style={{ animationDelay: '0.5s' }} />
              <Sparkles className="absolute top-1/3 left-0 w-5 h-5 text-cosmic-violet/50 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutNew;
