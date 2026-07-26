/**
 * Sygnal Motion Constants
 * All easing curves and duration values — imported everywhere, never redefined locally.
 */

/* GSAP-compatible easing string */
export const EASE_REVEAL = 'cubic-bezier(0.22, 1, 0.36, 1)';
export const EASE_REVEAL_GSAP = 'power3.out';

/* Durations in seconds (for GSAP/Framer Motion) */
export const DURATION_MICRO = 0.15;
export const DURATION_REVEAL = 0.75;
export const DURATION_REVEAL_LONG = 0.9;
export const DURATION_CAMERA = 1.8;
export const DURATION_CAMERA_SLOW = 2.5;
export const DURATION_PULSE = 1.2;
export const DURATION_LENIS = 1.1;
export const DURATION_FAQ_HEIGHT = 0.3;
export const DURATION_FAQ_CONTENT_DELAY = 0.1;

/* Hover */
export const HOVER_SCALE = 1.02;
export const HOVER_BRIGHTNESS = 1.15;

/* Parallax */
export const PARALLAX_MAX_OFFSET = 40;

/* Scroll scrub lag */
export const SCRUB_LAG = 0.8;

/* Framer Motion transition presets */
export const revealTransition = {
  duration: DURATION_REVEAL,
  ease: [0.22, 1, 0.36, 1],
};

export const revealLongTransition = {
  duration: DURATION_REVEAL_LONG,
  ease: [0.22, 1, 0.36, 1],
};

export const microTransition = {
  duration: DURATION_MICRO,
  ease: [0.22, 1, 0.36, 1],
};

export const cameraTransition = {
  duration: DURATION_CAMERA,
  ease: [0.22, 1, 0.36, 1],
};
