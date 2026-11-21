import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RanaAI from "@/components/RanaAI";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-[#120e20] to-[#1a0f3c]">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <TechStack />
      <Projects />
      <Contact />
      <Footer />
      <RanaAI />
    </div>
  );
};

export default Index;
