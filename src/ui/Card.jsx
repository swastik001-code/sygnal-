import React from 'react';
import { motion } from 'framer-motion';

export default function Card({ children, className = '', hoverable = true }) {
  const baseClasses = "border-t border-[var(--color-line-steel)] transition-colors duration-300";
  
  return (
    <motion.div
      className={`${baseClasses} ${className}`}
      whileHover={hoverable ? { 
        y: -2,
        borderColor: "var(--color-accent-amber)"
      } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
