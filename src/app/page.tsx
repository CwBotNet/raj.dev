import Navbar from "@/components/features/Navbar";
import Hero from "@/components/features/Hero";
import About from "@/components/features/About";
import Skills from "@/components/features/Skills";
import Projects from "@/components/features/Projects";
import Contact from "@/components/features/Contact";
import Footer from "@/components/features/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
