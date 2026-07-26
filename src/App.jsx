import React, { useEffect, useRef } from 'react';
import SceneCanvas from '@/scene/SceneCanvas';
import useLenis from '@/lib/useLenis';
import { initScrollTimeline } from '@/motion/scrollTimeline';

import Hero from '@/sections/Hero';
import Problem from '@/sections/Problem';
import Solution from '@/sections/Solution';
import HowItWorks from '@/sections/HowItWorks';
import SupportedChains from '@/sections/SupportedChains';
import AlertTypes from '@/sections/AlertTypes';
import DashboardShowcase from '@/sections/DashboardShowcase';
import EmailAlertExperience from '@/sections/EmailAlertExperience';
import TrustSection from '@/sections/TrustSection';
import Pricing from '@/sections/Pricing';
import FAQ from '@/sections/FAQ';
import FinalCTA from '@/sections/FinalCTA';
import Footer from '@/sections/Footer';

function App() {
  useLenis();
  const containerRef = useRef(null);

  useEffect(() => {
    const cleanup = initScrollTimeline(containerRef);
    return cleanup;
  }, []);

  return (
    <>
      <SceneCanvas />
      <main ref={containerRef} className="relative z-10 font-body text-[var(--color-text-steel)] selection:bg-[var(--color-accent-amber)] selection:text-[var(--color-bg-void)] overflow-x-hidden">
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <SupportedChains />
        <AlertTypes />
        <DashboardShowcase />
        <EmailAlertExperience />
        <TrustSection />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}

export default App;
