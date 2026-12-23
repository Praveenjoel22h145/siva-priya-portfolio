import { useCallback, useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import CursorEffects from './components/CursorEffects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PosterGallery from './components/PosterGallery';
import About from './components/About';
import Experience from './components/Experience';
import SkillsTools from './components/SkillsTools';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: sectionId === 'home' ? 0 : -20 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="plum-editorial-bg relative min-h-screen w-full text-[#F7EFF3]">
        <CursorEffects />
        <Navbar onNavigate={handleNavigate} />

        <main>
          <Hero onNavigate={handleNavigate} />
          <PosterGallery />
          <About />
          <Experience />
          <SkillsTools />
          <Services />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
