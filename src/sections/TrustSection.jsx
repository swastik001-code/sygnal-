import React from 'react';
import SectionHeading from '@/ui/SectionHeading';
import Card from '@/ui/Card';

export default function TrustSection() {
  return (
    <section id="trust" className="relative flex flex-col items-center justify-center min-h-[60vh] px-6 py-24">
      <SectionHeading 
        label="Security"
        title="Read-only by design"
        subtitle="Zero access to your funds. We only observe."
        align="center"
        className="mb-16"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <Card className="p-8">
          <h3 className="font-display text-xl text-[var(--color-text-signal)] mb-4">Public addresses only</h3>
          <p className="font-body text-[var(--color-text-steel)] leading-relaxed">
            Sygnal requires only public wallet addresses. We never request private keys, seed phrases, or wallet connections.
          </p>
        </Card>
        
        <Card className="p-8">
          <h3 className="font-display text-xl text-[var(--color-text-signal)] mb-4">Read-only architecture</h3>
          <p className="font-body text-[var(--color-text-steel)] leading-relaxed">
            Our monitoring infrastructure observes blockchain data through public RPC endpoints. We cannot initiate transactions or access funds.
          </p>
        </Card>
        
        <Card className="p-8">
          <h3 className="font-display text-xl text-[var(--color-text-signal)] mb-4">Infrastructure reliability</h3>
          <p className="font-body text-[var(--color-text-steel)] leading-relaxed">
            Distributed monitoring nodes with redundant alert delivery. Alerts are processed and delivered within seconds of on-chain confirmation.
          </p>
        </Card>
      </div>
    </section>
  );
}
