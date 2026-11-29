import { GraduationCap } from 'lucide-react';
import { educationList } from '../../data/education';
import SectionHeading from '../ui/SectionHeading';

export default function EducationPreviewSection() {
  return (
    <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="Education"
          description="Formal undergraduate engineering degree grounding my technical and analytical workflow."
        />

        {educationList.map((edu) => (
          <article
            key={edu.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-secondary)]/12 text-[var(--accent-secondary)]">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {edu.degree} — {edu.field}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{edu.institution}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{edu.university}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:text-right">
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]">
                Graduated {edu.graduationYear}
              </span>
              <span className="rounded-lg bg-[var(--accent-primary)]/15 px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)]">
                {edu.result}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
