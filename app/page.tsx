import { About } from "@/components/About";
import { Capabilities } from "@/components/Capabilities";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Marquee } from "@/components/Marquee";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <div className="shell">
      <Intro />
      <div className="grain" aria-hidden="true" />
      <Header />

      <main id="main">
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Skills />
        <Capabilities />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
