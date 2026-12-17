import { useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlatformModules } from './components/PlatformModules';
import { TechAndTimeline } from './components/TechAndTimeline';
import { FinancialsAndTeam } from './components/FinancialsAndTeam';
import { CompanyAndContact } from './components/CompanyAndContact';
import { ScrollProgressBar } from './components/MotionPrimitives';

export function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-noise min-h-screen bg-[#050914] text-slate-50">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <PlatformModules />
        <TechAndTimeline />
        <FinancialsAndTeam />
        <CompanyAndContact />
      </main>
    </div>
  );
}

export default App;
