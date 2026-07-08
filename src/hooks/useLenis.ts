import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      // lerp controls smoothness: 0.1 = silky, 0.15 = snappier
      lerp: 0.1,
      smoothWheel: true,
      // wheelMultiplier: 1 is natural speed
      wheelMultiplier: 1.0,
      // Prevent Lenis from fighting with GSAP on touch devices
      touchMultiplier: 1.5,
      // Use the native scroll event model for GSAP compatibility
      syncTouch: false,
    });

    lenisRef.current = lenis;
    (window as any).lenis = lenis;

    // Keep GSAP ScrollTrigger in sync with Lenis scroll position
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis from the GSAP ticker so they share one RAF loop.
    // GSAP ticker provides time in SECONDS — Lenis.raf() wants MILLISECONDS.
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);

    // Tighten lag smoothing: if a frame takes > 16ms, compensate (60fps target)
    gsap.ticker.lagSmoothing(200, 16);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
      (window as any).lenis = undefined;
    };
  }, []);

  return lenisRef;
}
