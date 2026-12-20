'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { HeroSection } from './HeroSection';
import { JourneySection } from './JourneySection';
import { WorksSection } from './WorksSection';
import { GetInTouchSection } from './GetInTouchSection';
import { SiteFooter } from './SiteFooter';

gsap.registerPlugin(ScrollTrigger);

export function LandingStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Ensure pinned ScrollTrigger measurements settle after Lenis & fonts initialize
    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="story-container"
    >
      <HeroSection pointer={pointerRef} reducedMotion={reducedMotion} />
      <JourneySection reducedMotion={reducedMotion} />
      <WorksSection reducedMotion={reducedMotion} />
      <GetInTouchSection reducedMotion={reducedMotion} />
      <SiteFooter />
    </div>
  );
}
