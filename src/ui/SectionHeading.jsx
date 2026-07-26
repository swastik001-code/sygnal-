import React from 'react';

export default function SectionHeading({ label, title, subtitle, className = '', align = 'left' }) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`flex flex-col gap-4 ${alignmentClass} ${className}`}>
      {label && (
        <span className="font-mono text-[11px] md:text-[12px] uppercase tracking-[0.08em] text-[var(--color-text-steel)]">
          {label}
        </span>
      )}
      <h2 className="font-display text-[var(--color-text-signal)] text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`font-body text-[var(--color-text-steel)] text-lg md:text-xl max-w-2xl leading-relaxed ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
