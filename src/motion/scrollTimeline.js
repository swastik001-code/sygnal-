import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useScrollStore from '@/lib/scrollStore';

gsap.registerPlugin(ScrollTrigger);

export function initScrollTimeline(containerRef) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8,
      onUpdate: (self) => useScrollStore.setState({ scrollProgress: self.progress })
    }
  });

  const state = {
    camX: 0, camY: 0, camZ: 8,
    objX: 0, objY: 0, objZ: 0,
    objScale: 1,
    lightIntensity: 1.0,
    rotX: 0, rotY: 0, rotZ: 0
  };

  const updateStore = () => {
    const store = useScrollStore.getState();
    store.setCameraPosition([state.camX, state.camY, state.camZ]);
    store.setObjectPosition([state.objX, state.objY, state.objZ]);
    store.setObjectScale(state.objScale);
    store.setLightIntensity(state.lightIntensity);
    store.setObjectRotation([state.rotX, state.rotY, state.rotZ]);
  };

  updateStore();

  tl.to(state, { camZ: 7.4, duration: 8, ease: 'none', onUpdate: updateStore })
    // Section 2: a deliberate 20 degree turn.
    .to(state, { camX: -1.1, camY: 0.25, camZ: 7.5, objX: 0.75, rotY: 0.35, duration: 12, ease: 'none', onUpdate: updateStore })
    // Section 3: continue the reveal with a restrained tilt.
    .to(state, { camX: -1.6, camY: 0.4, camZ: 6.7, objX: 0, rotX: 0.13, rotY: 0.87, rotZ: -0.06, duration: 14, ease: 'none', onUpdate: updateStore })
    // Section 4: show the precision-machined edge.
    .to(state, { camX: -2, camY: 0.65, camZ: 7.1, rotX: 0.08, rotY: 1.55, rotZ: 0.02, duration: 12, ease: 'none', onUpdate: updateStore })
    // Section 5: reveal the reverse.
    .to(state, { rotX: -0.1, rotY: 2.5, rotZ: 0.08, duration: 12, ease: 'none', onUpdate: updateStore })
    // Section 6: a single controlled flip, never a spin.
    .to(state, { camX: -1.7, camY: 0.35, camZ: 7.8, rotX: 0.28, rotY: 3.25, rotZ: -0.1, duration: 12, ease: 'none', onUpdate: updateStore })
    .to(state, { objScale: 0.42, objX: 3, objY: 1.9, duration: 10, ease: 'none', onUpdate: updateStore })
    .to(state, { duration: 8, ease: 'none' })
    // Final CTA: settle in a composed front-facing pose.
    .to(state, { objScale: 1, objX: 0, objY: 0, rotX: 0.04, rotY: 0.16, rotZ: -0.035, lightIntensity: 1.08, duration: 6, ease: 'none', onUpdate: updateStore })
    .to(state, { lightIntensity: 1.0, duration: 6, ease: 'none', onUpdate: updateStore });

  return () => {
    tl.kill();
    tl.scrollTrigger?.kill();
  };
}
