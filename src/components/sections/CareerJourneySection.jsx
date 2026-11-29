import { careerJourney } from '../../data/experience';
import SectionHeading from '../ui/SectionHeading';

export default function CareerJourneySection() {
  return (
    <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Timeline"
          title="Career & Development Journey"
          description="A transparent progression from B.Tech Mechanical Engineering and Quality Engineering into full-stack MERN software development."
        />

        <ol className="relative border-l border-[var(--border-subtle)] ml-3 space-y-8">
          {careerJourney.map((step, index) => (
            <li key={`${step.period}-${index}`} className="ml-6">
              <span
                className="absolute -left-[9px] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-main)]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
              </span>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="rounded-md bg-[var(--accent-primary)]/15 px-2.5 py-0.5 text-xs font-bold text-[var(--accent-primary)]">
                    {step.period}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    {step.tag}
                  </span>
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
