import React, { useEffect, useRef } from 'react';
import useScrollStore from '@/lib/scrollStore';

export default function Footer() {
  const { scrollProgress, setObjectVisible } = useScrollStore();
  const footerRef = useRef(null);

  useEffect(() => {
    if (scrollProgress > 0.98) {
      setObjectVisible(false);
    } else {
      setObjectVisible(true);
    }
  }, [scrollProgress, setObjectVisible]);

  return (
    <footer ref={footerRef} className="border-t border-[var(--color-line-steel)] bg-[var(--color-bg-void)] px-6 py-12 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <span className="font-display text-xl text-[var(--color-text-signal)] tracking-wide uppercase">Sygnal</span>
          <span className="font-mono text-sm text-[var(--color-text-steel)]">Built for precision, not hype.</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 font-mono text-sm">
          <a href="#" className="text-[var(--color-text-steel)] hover:text-[var(--color-text-signal)] transition-colors">Privacy Policy</a>
          <a href="#" className="text-[var(--color-text-steel)] hover:text-[var(--color-text-signal)] transition-colors">Terms of Service</a>
          <a href="#" className="text-[var(--color-text-steel)] hover:text-[var(--color-text-signal)] transition-colors">Status</a>
          <a href="#" className="text-[var(--color-text-steel)] hover:text-[var(--color-text-signal)] transition-colors">Contact</a>
        </div>
        
        <div className="font-mono text-sm text-[var(--color-text-steel)]">
          © 2025 Sygnal. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
