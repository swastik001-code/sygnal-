import React from 'react';
import Button from '@/ui/Button';

export default function FinalCTA() {
  return (
    <section id="start" className="relative flex flex-col items-center justify-center min-h-[60vh] px-6 py-24">
      <div className="max-w-2xl text-center">
        <h2 className="font-display text-4xl md:text-5xl text-[var(--color-text-signal)] mb-8">
          We're already watching. <br />
          <span className="text-[var(--color-text-steel)]">Add your first wallet.</span>
        </h2>
        
        <div className="flex justify-center">
          <Button variant="primary" className="text-lg px-8 py-4">
            Get started
          </Button>
        </div>
      </div>
    </section>
  );
}
