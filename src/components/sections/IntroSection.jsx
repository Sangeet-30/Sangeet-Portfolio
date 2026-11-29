import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { personal } from '../../data/personal';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

export default function IntroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-10 sm:py-14 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <SectionHeading
          eyebrow="About Me"
          title={personal.intro.heading}
          action={
            <Button to="/about" variant="secondary" size="md">
              More About Me
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          }
        />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7 space-y-2 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {personal.intro.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-3">
                Core Engineering Focus
              </p>
              <ul className="flex flex-wrap gap-2">
                {personal.intro.highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <CheckCircle2
                      className="w-3.5 h-3.5 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
