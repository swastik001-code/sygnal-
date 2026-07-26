/**
 * Sygnal Design Tokens — Single source of truth.
 * Import into tailwind.config.js and any inline style needs.
 * CSS custom properties version lives in tokens.css.
 */

export const colors = {
  bgVoid: '#f8f8f6',
  bgPanel: '#f1f0ec',
  lineSteel: '#d8d5cd',
  textSignal: '#191917',
  textSteel: '#67645d',
  accentAmber: '#a86b20',
};

export const fonts = {
  display: '"Suisse Int\'l", "Inter Tight", sans-serif',
  body: '"Inter", "General Sans", sans-serif',
  mono: '"IBM Plex Mono", "Berkeley Mono", monospace',
};

export const radii = {
  base: '4px',
};

export const motion = {
  easeReveal: 'cubic-bezier(0.22, 1, 0.36, 1)',
  durationMicro: '150ms',
  durationReveal: '750ms',
  durationCamera: '1.8s',
  durationPulse: '1.2s',
  durationLenis: 1.1,
  hoverScale: 1.02,
  hoverBrightnessLift: 1.15,
  parallaxMaxOffset: 40,
};

export const breakpoints = {
  desktop: 1440,
  smallDesktop: 1024,
  mobile: 768,
  smallMobile: 420,
};
