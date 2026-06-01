import { motion, useScroll, useSpring } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import ExperienceSection from "./components/Experience";
import Projects from "./components/Projects";
import EducationSection from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden selection:bg-violet-500/30 selection:text-violet-200">
      {/* Premium top scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Dynamic Island Pill Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <ExperienceSection />
        <Projects />
        <EducationSection />
        <Contact />
      </main>

      {/* Premium minimal footer */}
      <Footer />
    </div>
  );
}

