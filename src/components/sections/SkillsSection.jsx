import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import TechIcon from '../ui/TechIcon';

export default function SkillsSection({ compactHome = false, id = 'skills' }) {
  if (compactHome) {
    return (
      <section id={id} className="py-12 sm:py-16 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            eyebrow="Technical Stack"
            title="Skills & Engineering Tools"
            description="Compact overview across all categories — view detailed engineering practices and project usage on the About page."
            action={
              <Button to="/about#skills" variant="secondary" size="md">
                All Skills &amp; Tools
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((cat) => {
              const previewSkills = cat.skills.slice(0, 3);
              const extraCount = Math.max(0, cat.skills.length - previewSkills.length);

              return (
                <div
                  key={cat.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                      {cat.title}
                    </h3>
                    <span className="shrink-0 text-[11px] font-semibold text-[var(--text-secondary)]">
                      {cat.skills.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {previewSkills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                      >
                        <TechIcon iconKey={skill.iconKey} className="w-3 h-3 shrink-0" />
                        {skill.name}
                      </span>
                    ))}
                    {extraCount > 0 && (
                      <span className="inline-flex items-center rounded-md border border-dashed border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                        +{extraCount} more
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="py-16 sm:py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Engineering Tools"
          description="Detailed breakdown of technologies, engineering patterns and tools applied across full-stack MERN builds, security flows and deployment workflows."
          action={
            <Button to="/projects" variant="secondary" size="md">
              Explore Projects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillCategories.map((cat, index) => {
            const isOddLast =
              skillCategories.length % 2 === 1 && index === skillCategories.length - 1;

            return (
              <div
                key={cat.id}
                className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 flex flex-col justify-between gap-4${
                  isOddLast ? ' md:col-span-2' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">{cat.subtitle}</p>
                    </div>
                    <span className="shrink-0 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                      {cat.skills.length} skills
                    </span>
                  </div>

                  {cat.detail && (
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {cat.detail}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                      >
                        <TechIcon iconKey={skill.iconKey} className="w-3.5 h-3.5 shrink-0" />
                        {skill.name}
                      </span>
                    ))}
                  </div>

                  {cat.practices?.length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {cat.practices.map((practice) => (
                        <li
                          key={practice}
                          className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{practice}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {cat.appliedIn?.length > 0 && (
                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] mr-1">
                      Applied in:
                    </span>
                    {cat.appliedIn.map((project) => (
                      <span
                        key={project}
                        className="rounded-md bg-[var(--accent-primary)]/10 px-2 py-0.5 text-[11px] font-medium text-[var(--accent-primary)]"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
