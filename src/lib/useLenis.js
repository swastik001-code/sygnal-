import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DURATION_LENIS } from '@/motion/easings';

/**
 * Initializes Lenis smooth scroll and wires it to GSAP ScrollTrigger.
 * Returns the Lenis instance ref.
 */
export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: DURATION_LENIS,
      easing: (t) => {
        /* cubic-bezier(0.22, 1, 0.36, 1) approximation */
        return 1 - Math.pow(1 - t, 3);
      },
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    /* Feed Lenis into GSAP's ScrollTrigger */
    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    let frameId;
    function raf(time) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(frameId);
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
export default useLenis;
