import React from 'react';
import SectionHeading from '@/ui/SectionHeading';
import Card from '@/ui/Card';
import Button from '@/ui/Button';

export default function Pricing() {
  return (
    <section id="pricing" className="relative flex flex-col items-center justify-center min-h-[100vh] px-6 py-24">
      <SectionHeading 
        label="Pricing"
        title="Simple, transparent plans"
        subtitle="Start monitoring for free, upgrade when you need more power."
        align="center"
        className="mb-16"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {/* Free Tier */}
        <Card className="p-8 flex flex-col h-full border-[var(--color-line-steel)]">
          <div className="mb-8">
            <h3 className="font-display text-2xl text-[var(--color-text-signal)] mb-2">Free</h3>
            <div className="font-mono text-3xl text-[var(--color-text-signal)] mb-4">$0 <span className="text-sm text-[var(--color-text-steel)]">/ month</span></div>
            <p className="font-body text-[var(--color-text-steel)]">For casual monitoring.</p>
          </div>
          
          <ul className="flex-grow space-y-4 mb-8 font-body text-sm text-[var(--color-text-steel)]">
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              2 wallets
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              5 alert conditions
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              Email notifications
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              15-minute check interval
            </li>
          </ul>
          
          <Button variant="secondary" className="w-full justify-center">Get started</Button>
        </Card>
        
        {/* Pro Tier */}
        <Card className="p-8 flex flex-col h-full border-[var(--color-accent-amber)] relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-bg-void)] px-3 text-xs font-mono text-[var(--color-accent-amber)] border border-[var(--color-accent-amber)] rounded-[4px]">
            RECOMMENDED
          </div>
          <div className="mb-8">
            <h3 className="font-display text-2xl text-[var(--color-text-signal)] mb-2">Pro</h3>
            <div className="font-mono text-3xl text-[var(--color-text-signal)] mb-4">$12 <span className="text-sm text-[var(--color-text-steel)]">/ month</span></div>
            <p className="font-body text-[var(--color-text-steel)]">For active traders and investors.</p>
          </div>
          
          <ul className="flex-grow space-y-4 mb-8 font-body text-sm text-[var(--color-text-steel)]">
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              20 wallets
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              Unlimited alerts
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              Email notifications
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              1-minute check interval
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              All supported chains
            </li>
          </ul>
          
          <Button variant="primary" className="w-full justify-center">Get started</Button>
        </Card>
        
        {/* Enterprise Tier */}
        <Card className="p-8 flex flex-col h-full border-[var(--color-line-steel)]">
          <div className="mb-8">
            <h3 className="font-display text-2xl text-[var(--color-text-signal)] mb-2">Enterprise</h3>
            <div className="font-mono text-3xl text-[var(--color-text-signal)] mb-4">Custom</div>
            <p className="font-body text-[var(--color-text-steel)]">For teams and high-volume needs.</p>
          </div>
          
          <ul className="flex-grow space-y-4 mb-8 font-body text-sm text-[var(--color-text-steel)]">
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              Unlimited wallets
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              Unlimited alerts
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              Priority delivery
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              Dedicated support
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[var(--color-accent-amber)] mt-0.5">―</span>
              Custom integrations
            </li>
          </ul>
          
          <Button variant="secondary" className="w-full justify-center">Contact sales</Button>
        </Card>
      </div>
    </section>
  );
}
