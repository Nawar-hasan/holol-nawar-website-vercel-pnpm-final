import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Transformation from "@/components/Transformation";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main className="site-shell">
      <ScrollProgress />
      <Navigation />
      <Hero />
      <Services />
      <Transformation />
      <Industries />
      <Process />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
