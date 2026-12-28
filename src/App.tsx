/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import { navigate, scrollToTarget } from './utils/navigation';
import { frameTime } from './lib/frame-time';
import { findProject } from './seo/meta';
import { useRouteMeta } from './seo/use-route-meta';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import WorkPage from './components/WorkPage';
import SatinBackdrop from './components/ui/SatinBackdrop';
import { Waves } from './components/ui/wave-background';
import CursorLabel from './components/ui/CursorLabel';

const ResumeModal = lazy(() => import('./components/ResumeModal'));

export default function App() {
  const envBgType = import.meta.env.VITE_BACKGROUND_TYPE || '0';
  const envBgCycleMins = parseInt(import.meta.env.VITE_BACKGROUND_CYCLE_MINUTES || '10', 10);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [bgCycle, setBgCycle] = useState(0);
  const [route, setRoute] = useState(() => window.location.pathname.replace(/\/+$/, '') || '/');

  /* Case-study overlay route: /work/:slug */
  const workSlug = route.startsWith('/work/')
    ? decodeURIComponent(route.slice('/work/'.length))
    : null;
  const workProject = workSlug ? findProject(workSlug) : null;

  useRouteMeta(route);

  useEffect(() => {
    if (envBgType === '0-1') {
      const interval = setInterval(() => {
        setBgCycle(prev => (prev === 0 ? 1 : 0));
      }, envBgCycleMins * 60 * 1000);
      
      return () => clearInterval(interval);
    }
  }, [envBgType, envBgCycleMins]);

  const activeBg = envBgType === '0-1' ? bgCycle.toString() : envBgType;

  useEffect(() => {
    // Reloads keep the current URL, so /resume and /work/:slug reopen their overlays
    const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/';
    const handleLocationChange = () => {
      const path = currentPath();
      setRoute(path);
      setIsResumeOpen(path === '/resume');
    };

    // Check initial path
    handleLocationChange();

    // A browser reload of the home page starts from the top (the scroll-driven
    // hero animations expect it); overlay and section URLs are restored as-is
    const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (navEntry?.type === 'reload' && currentPath() === '/') window.scrollTo(0, 0);

    // Check if initial load requires scrolling
    const sectionId = currentPath().substring(1);
    if (['about', 'experience', 'projects', 'contact'].includes(sectionId)) {
      setTimeout(() => scrollToTarget(sectionId), 500);
    }

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Initialize Lenis for smooth scrolling and sync with GSAP.
  // Skipped for reduced-motion users — they get native, instant scrolling.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 0.7, // Reduced from 1.2 for snappier, less "floaty/laggy" feeling
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    (window as any).lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    // Keep a stable reference so cleanup removes the exact same callback
    const tick = () => lenis.raf(frameTime());
    gsap.ticker.add(tick);

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      if ((window as any).lenis === lenis) delete (window as any).lenis;
    };
  }, []);

  // Closing an overlay only restores the URL — the page stays where the visitor left it
  const closeResume = useCallback(() => {
    setIsResumeOpen(false);
    navigate('/', undefined, { scroll: false });
  }, []);

  const closeWork = useCallback(() => navigate('/', undefined, { scroll: false }), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-white font-sans selection:bg-white/20 selection:text-white overflow-x-hidden">
        <CursorLabel />
        <Suspense fallback={null}>
          <ResumeModal isOpen={isResumeOpen} onClose={closeResume} />
        </Suspense>

        <AnimatePresence>
          {workProject && <WorkPage slug={workSlug!} onClose={closeWork} />}
        </AnimatePresence>


        {/* Dynamic Background Toggle */}
        {activeBg === '1' ? (
          <div className="fixed inset-0 z-0 pointer-events-none">
            <Waves className="h-full w-full" strokeColor="rgba(255, 255, 255, 0.3)" />
          </div>
        ) : (
          <SatinBackdrop />
        )}

        <Navbar />
        <main className="relative z-10 flex flex-col gap-16 md:gap-24">
          <Hero paused={isResumeOpen || !!workProject} />
          <Projects paused={isResumeOpen || !!workProject} />
          <Experience paused={isResumeOpen || !!workProject} />
          <About paused={isResumeOpen || !!workProject} />
          <Testimonials />
          <Contact paused={isResumeOpen || !!workProject} />
        </main>
      </div>
    </MotionConfig>
  );
}
