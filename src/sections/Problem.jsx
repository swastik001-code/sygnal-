import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/lib/useReducedMotion';

export default function Problem() {
  const prefersReducedMotion = useReducedMotion();
  const vignettes = [
    "Your wallet received 847 USDC at 03:14 UTC. You found out six hours later.",
    "ETH dropped 23% in forty minutes. Your stop-loss was on another exchange.",
    "A token you forgot about was drained from a wallet you stopped checking."
  ];

  return (
    <section id="problem" data-section="problem" className="min-h-[120vh] flex items-center px-6 relative z-10 pointer-events-none">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col gap-12 max-w-lg pointer-events-auto">
          {vignettes.map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: prefersReducedMotion ? 0 : i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="border-l border-[var(--color-accent-amber)] pl-6"
            >
              <p className="font-display text-[var(--color-text-signal)] text-2xl md:text-3xl leading-snug">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
