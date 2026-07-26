import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/ui/SectionHeading';
import Card from '@/ui/Card';

export default function HowItWorks() {
  const steps = [
    {
      title: "Enter any public wallet address",
      desc: "Paste an address from any supported chain. No private keys. No wallet connection. No custody."
    },
    {
      title: "Set your alert conditions",
      desc: "Price thresholds, transaction alerts, portfolio movements, new token detection. Configure once."
    },
    {
      title: "Get notified by email",
      desc: "When a condition is met, Sygnal sends an alert immediately. No delay. No digest batching."
    }
  ];

  return (
    <section id="how-it-works" data-section="how-it-works" className="min-h-[120vh] flex items-center px-6 relative z-10">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col justify-center">
          <SectionHeading 
            label="Methodology"
            title="Set it and forget it."
          />
        </div>
        <div className="flex flex-col divide-y divide-[var(--color-line-steel)]">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, z: -100, rotateX: 10 }}
              whileInView={{ opacity: 1, z: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="py-8" hoverable={false}>
                <div className="flex gap-6">
                  <span className="font-mono text-xl text-[var(--color-accent-amber)]">
                    0{i + 1}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-xl text-[var(--color-text-signal)]">
                      {step.title}
                    </h3>
                    <p className="font-body text-[var(--color-text-steel)]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
