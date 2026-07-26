import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/ui/SectionHeading';
import dashboardImage from '@/assets/mockups/dashboard.jpg';

export default function DashboardShowcase() {
  const [isVisible, setIsVisible] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (imgRef.current) {
      observer.observe(imgRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="dashboard" data-section="dashboard" className="min-h-[100vh] flex flex-col items-center justify-center px-6 relative z-10">
      <div className="max-w-6xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <SectionHeading 
            align="center"
            title="Your wallets. Every chain. One view."
          />
        </motion.div>

        <motion.div
          ref={imgRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative overflow-hidden border-y border-[var(--color-line-steel)] aspect-[16/9] flex items-center justify-center"
        >
          {isVisible ? (
            <img 
              src={dashboardImage}
              alt="Sygnal Dashboard Mockup" 
              className="w-full h-full object-cover opacity-90"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
          ) : null}
          <div className="hidden absolute text-[var(--color-text-steel)] font-mono text-sm">
            [Dashboard Interface]
          </div>
        </motion.div>
      </div>
    </section>
  );
}
