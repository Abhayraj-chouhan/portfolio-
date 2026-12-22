import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050507] text-zinc-100">
        {/* Global ambient backdrop: subtle grid, restrained orbs, fine noise */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-grid-architectural opacity-90" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[540px] w-[1080px] rounded-full bg-indigo-600/[0.09] blur-[130px]" />
          <div className="absolute top-[42%] -left-48 h-[460px] w-[460px] rounded-full bg-violet-600/[0.065] blur-[130px]" />
          <div className="absolute bottom-[12%] -right-40 h-[440px] w-[440px] rounded-full bg-sky-500/[0.06] blur-[130px]" />
          <div className="absolute inset-0 bg-noise" />
        </div>

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Achievements />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
