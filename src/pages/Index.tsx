import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ObstacleAndSolution from "@/components/ObstacleAndSolution";
import WhyChooseUs from "@/components/WhyChooseUs";
import Processes from "@/components/Processes";
import AboutNew from "@/components/AboutNew";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ObstacleAndSolution />
      <WhyChooseUs />
      <Processes />
      <AboutNew />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
