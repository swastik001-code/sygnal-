import React from 'react';
import { motion } from 'framer-motion';

export default function Button({ children, onClick, variant = 'primary', className = '', href }) {
  const isPrimary = variant === 'primary';
  const baseClasses = "inline-flex items-center justify-center rounded-[4px] font-body text-sm font-medium transition-colors focus:outline-none focus:ring-1 focus:ring-accent-amber cursor-pointer";
  
  const primaryClasses = "bg-[var(--color-accent-amber)] text-[var(--color-bg-void)] hover:brightness-115";
  const secondaryClasses = "border border-[var(--color-line-steel)] text-[var(--color-text-signal)] bg-transparent";

  const classes = `${baseClasses} ${isPrimary ? primaryClasses : secondaryClasses} px-4 py-2 ${className}`;

  const MotionComponent = href ? motion.a : motion.button;
  const props = href ? { href } : { onClick };

  return (
    <MotionComponent
      {...props}
      className={classes}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </MotionComponent>
  );
}
