import { ArrowRight, Briefcase } from 'lucide-react';
import { workExperience } from '../../data/experience';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

export default function ExperiencePreviewSection() {
  return (
    <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Experience"
          title="Industry Background"
          description="Previous engineering experience demonstrating process discipline, quality assurance, and analytical problem-solving."
          action={
            <Button to="/experience" variant="secondary" size="md">
              Experience & Education
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          }
        />

        {workExperience.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]">
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[var(--accent-primary)]">{item.company}</p>
                </div>
              </div>
              <div className="text-xs sm:text-right text-[var(--text-secondary)]">
                <p className="font-semibold text-[var(--text-primary)]">{item.duration}</p>
                <p>{item.tenure}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
