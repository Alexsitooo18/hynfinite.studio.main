import { Card } from "@/components/ui/card";
import landingMockup from "@/assets/landing-mockup.jpg";
import logoMockup from "@/assets/logo-mockup.jpg";
import teamCollab from "@/assets/team-collab.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Landing Page Corporativa",
      description: "Diseño moderno y optimizado para conversión",
      image: landingMockup,
      category: "Web Design"
    },
    {
      title: "Identidad de Marca",
      description: "Branding completo con logo y paleta de colores",
      image: logoMockup,
      category: "Branding"
    },
    {
      title: "Plataforma Colaborativa",
      description: "Sistema web para equipos remotos",
      image: teamCollab,
      category: "Web App"
    }
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-deep-space">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 gradient-hero opacity-50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-cosmic-white">
            Proyectos <span className="gradient-text">Recientes</span>
          </h2>
          <p className="text-lg text-cosmic-white/80">
            Algunos de nuestros trabajos que han ayudado a marcas a despegar en el universo digital
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden group cursor-pointer bg-card/30 backdrop-blur-sm border-muted hover:border-cosmic-blue transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cosmic-blue/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold bg-stellar-cyan text-white rounded-full">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-cosmic-blue transition-smooth">
                  {project.title}
                </h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
