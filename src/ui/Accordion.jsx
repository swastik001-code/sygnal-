import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Accordion({ items, numbering = true }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full flex flex-col border-t border-[var(--color-line-steel)]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="border-b border-[var(--color-line-steel)]">
            <button
              onClick={() => toggleItem(index)}
              className="w-full py-6 flex items-center justify-between text-left focus:outline-none focus:bg-white/5 cursor-pointer"
            >
              <div className="flex items-center gap-6">
                {numbering && (
                  <span className="font-mono text-sm text-[var(--color-text-steel)]">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                )}
                <span className="font-display text-lg md:text-xl text-[var(--color-text-signal)]">
                  {item.question}
                </span>
              </div>
              <span className="text-[var(--color-text-steel)] text-2xl">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                    className="pb-6 pr-12 font-body text-[var(--color-text-steel)] leading-relaxed"
                  >
                    {item.answer}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
