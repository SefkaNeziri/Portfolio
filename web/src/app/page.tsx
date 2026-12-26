
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certifications from "./components/Certifications";

// Glavna stranica sastavlja sve komponente.
export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F3F1] text-[#4E403D]">
      <Navbar />

      <Hero
        name="Sefka Neziri"
        title="Junior Full-Stack Developer"
        subtitle="Software Technology Engineering Student at VIA University College"
      />

      <About />
      <Skills />
      <Experience />
      <Certifications />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
