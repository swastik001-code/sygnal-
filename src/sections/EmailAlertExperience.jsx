import React from 'react';
import useScrollStore from "@/lib/scrollStore";
import SectionHeading from '@/ui/SectionHeading';
import { revealTransition } from '@/motion/easings';

export default function EmailAlertExperience() {
  const { scrollProgress } = useScrollStore();
  
  // Animation: "ejected from object" — brief, sharp translateY motion into view, then static
  // Scroll range: 80-88%
  // Eject starts at 80, finishes at 82
  const progress = Math.max(0, Math.min(1, (scrollProgress - 0.80) / 0.02));
  
  const transform = `translateY(${(1 - progress) * 50}px) scale(${0.95 + 0.05 * progress})`;
  const opacity = progress;

  return (
    <section id="email-experience" className="relative flex flex-col items-center justify-center min-h-[80vh] px-6 py-24">
      <SectionHeading 
        label="Delivery"
        title="Instant Notifications"
        subtitle="Alerts delivered straight to your inbox within seconds of on-chain confirmation."
        align="center"
        className="mb-16"
      />
      
      <div 
        className="w-full max-w-2xl border border-[var(--color-line-steel)] rounded-[4px] bg-[var(--color-bg-panel)] overflow-hidden flex flex-col"
        style={{ transform, opacity, transition: revealTransition }}
      >
        {/* Email Client Header */}
        <div className="border-b border-[var(--color-line-steel)] px-4 py-3 flex items-center gap-3 bg-[var(--color-bg-void)]">
          <div className="w-3 h-3 rounded-[4px] bg-[var(--color-line-steel)] opacity-50" />
          <div className="w-3 h-3 rounded-[4px] bg-[var(--color-line-steel)] opacity-50" />
          <div className="w-3 h-3 rounded-[4px] bg-[var(--color-line-steel)] opacity-50" />
        </div>
        
        {/* Email Meta */}
        <div className="p-6 border-b border-[var(--color-line-steel)]">
          <div className="flex justify-between items-start mb-2">
            <div className="text-[var(--color-text-signal)] font-display text-lg">Alert: ETH price exceeded $4,200.00</div>
            <div className="text-[var(--color-text-steel)] font-mono text-sm">10:42 AM</div>
          </div>
          <div className="flex gap-2 text-sm">
            <span className="text-[var(--color-text-steel)]">From:</span>
            <span className="text-[var(--color-text-signal)]">alerts@usesygnal.app</span>
          </div>
          <div className="flex gap-2 text-sm mt-1">
            <span className="text-[var(--color-text-steel)]">To:</span>
            <span className="text-[var(--color-text-signal)]">user@example.com</span>
          </div>
        </div>
        
        {/* Email Body */}
        <div className="p-6 font-body text-[var(--color-text-steel)]">
          <p className="mb-6">The following alert condition has been met for your monitored wallet:</p>
          
          <div className="bg-[var(--color-bg-void)] border border-[var(--color-line-steel)] rounded-[4px] p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-[var(--color-text-steel)] mb-1 uppercase tracking-wider">Wallet</div>
                <div className="font-mono text-[var(--color-text-signal)] text-sm break-all">0x71C...976F</div>
              </div>
              <div>
                <div className="text-xs text-[var(--color-text-steel)] mb-1 uppercase tracking-wider">Condition</div>
                <div className="text-[var(--color-text-signal)] text-sm">ETH Price {'>'} $4,200.00</div>
              </div>
              <div>
                <div className="text-xs text-[var(--color-text-steel)] mb-1 uppercase tracking-wider">Current Value</div>
                <div className="text-[var(--color-accent-amber)] font-mono text-sm">$4,215.30</div>
              </div>
              <div>
                <div className="text-xs text-[var(--color-text-steel)] mb-1 uppercase tracking-wider">Timestamp</div>
                <div className="font-mono text-[var(--color-text-signal)] text-sm">2025-05-12 10:42:05 UTC</div>
              </div>
            </div>
          </div>
          
          <div className="mt-8">
            <a href="#dashboard" className="inline-block px-4 py-2 border border-[var(--color-accent-amber)] text-[var(--color-accent-amber)] rounded-[4px] text-sm hover:bg-[var(--color-accent-amber)] hover:text-[var(--color-bg-void)] transition-colors duration-200">
              View in Dashboard
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
