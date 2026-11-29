import { motion, useReducedMotion } from 'motion/react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${
        align === 'center' ? 'text-center md:flex-col md:items-center' : ''
      } ${className}`}
    >
      <div className={align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-2xl'}>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-2.5">
            {eyebrow}
          </p>
        )}
        <h2 className="fluid-section-title font-bold text-[var(--text-primary)]">{title}</h2>
        {description && (
          <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
