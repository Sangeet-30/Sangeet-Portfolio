import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { personal } from '../../data/personal';
import { careerJourney } from '../../data/experience';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

export default function IntroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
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
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
              {personal.intro.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {careerJourney.map((step) => (
                <span
                  key={`${step.period}-${step.title}`}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  <strong className="text-[var(--accent-primary)]">{step.period}:</strong>{' '}
                  {step.title}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-4">
                Core Engineering Focus
              </p>
              <ul className="space-y-2.5">
                {personal.intro.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 text-[var(--accent-primary)]"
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
