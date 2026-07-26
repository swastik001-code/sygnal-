/**
 * Sygnal scroll state store (Zustand)
 * Central state for the scroll-driven camera and coin reveal.
 */
import { create } from 'zustand';

const useScrollStore = create((set) => ({
  /* 0–1 normalized scroll progress */
  scrollProgress: 0,
  setScrollProgress: (v) => set({ scrollProgress: v }),

  /* Camera targets (interpolated in CameraRig) */
  cameraPosition: [0, 0, 8],
  cameraLookAt: [0, 0, 0],
  setCameraPosition: (pos) => set({ cameraPosition: pos }),
  setCameraLookAt: (look) => set({ cameraLookAt: look }),

  /* Object scale (for shrinking during dashboard section) */
  objectScale: 1,
  setObjectScale: (s) => set({ objectScale: s }),

  /* Object position offset */
  objectPosition: [0, 0, 0],
  setObjectPosition: (p) => set({ objectPosition: p }),

  /* Coin orientation target, in radians. */
  objectRotation: [0, 0, 0],
  setObjectRotation: (rotation) => set({ objectRotation: rotation }),

  /* Light intensity multiplier (for trust section +8%) */
  lightIntensity: 1,
  setLightIntensity: (v) => set({ lightIntensity: v }),

  /* Object visibility (hidden in the footer) */
  objectVisible: true,
  setObjectVisible: (v) => set({ objectVisible: v }),

}));

export { useScrollStore };
export default useScrollStore;
