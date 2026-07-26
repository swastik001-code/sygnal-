import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/ui/SectionHeading';
import Card from '@/ui/Card';

export default function AlertTypes() {
  const alerts = [
    { title: "Price Above/Below", desc: "ETH price exceeds $4,200 or drops below $2,800" },
    { title: "Wallet Value Above/Below", desc: "Total wallet value crosses $50,000 threshold" },
    { title: "Portfolio % Movement", desc: "Portfolio value changes more than 15% in 24 hours" },
    { title: "Large Transaction", desc: "Any single transaction exceeding 10 ETH detected" },
    { title: "Incoming Transaction", desc: "Wallet 0x4F...2A received 12.4 ETH at 14:02 UTC" },
    { title: "Outgoing Transaction", desc: "3,500 USDC sent from monitored wallet" },
    { title: "New Token Received", desc: "Previously unseen token appears in wallet balance" }
  ];

  return (
    <section id="alerts" data-section="alerts" className="min-h-[120vh] py-32 flex flex-col justify-center px-6 relative z-10 pointer-events-none">
      <div className="max-w-6xl mx-auto w-full pointer-events-auto">
        <SectionHeading 
          align="center"
          label="Capabilities"
          title="Alerts for every eventuality."
          className="mb-20"
        />
        
        <div className="flex flex-wrap justify-center gap-6">
          {alerts.map((alert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="w-full max-w-[320px]"
            >
              <Card className="p-6 h-full flex flex-col justify-between" hoverable>
                <h4 className="font-display text-base text-[var(--color-text-signal)] mb-3">
                  {alert.title}
                </h4>
                <p className="font-mono text-xs text-[var(--color-text-steel)] leading-relaxed pt-3 border-t border-[var(--color-line-steel)]">
                  {alert.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
