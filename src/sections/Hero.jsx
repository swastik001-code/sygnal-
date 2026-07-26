import React from 'react';
import { motion } from 'framer-motion';
import Button from '@/ui/Button';

export default function Hero() {
  return (
    <section id="hero" data-section="hero" className="min-h-screen flex items-center justify-center px-6 relative z-10">
      <motion.div 
        className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <h1 className="font-display text-[var(--color-text-signal)] text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1]">
          We watch every wallet so you don't have to.
        </h1>
        <p className="font-body text-[var(--color-text-steel)] text-lg md:text-xl lg:text-2xl max-w-2xl leading-relaxed">
          Multi-chain wallet monitoring with real-time email alerts for price movements, transactions, and portfolio changes.
        </p>
        <Button 
          variant="primary" 
          onClick={() => {
            document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="mt-4 px-8 py-4 text-base"
        >
          Get started
        </Button>
      </motion.div>
    </section>
  );
}
