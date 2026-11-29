import { skillCategories } from '../../data/skills';
import SectionHeading from '../ui/SectionHeading';
import TechIcon from '../ui/TechIcon';

export default function SkillsSection() {
  return (
    <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Engineering Tools"
          description="Core technologies used across full-stack MERN applications, authentication systems, databases and cloud deployments."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6"
            >
              <div className="mb-4">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {cat.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{cat.subtitle}</p>
              </div>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
