import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="w-full bg-background text-foreground overflow-x-hidden">
      <Hero />
      <About />
      <Education />
      <TechStack />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
