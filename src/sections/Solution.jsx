import React from 'react';
import SectionHeading from '@/ui/SectionHeading';

export default function Solution() {
  return (
    <section id="solution" data-section="solution" className="min-h-[140vh] flex items-center justify-center px-6 relative z-10 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto px-2 md:px-12 py-12 border-y border-[var(--color-line-steel)]">
        <SectionHeading 
          align="center"
          title="Sygnal watches. You don't have to."
          subtitle="Continuous monitoring across every chain you use. Alerts configured once, delivered the moment conditions are met. No dashboards to check. No apps to open."
        />
      </div>
    </section>
  );
}
