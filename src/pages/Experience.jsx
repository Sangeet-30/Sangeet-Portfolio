import { Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import CareerJourneySection from '../components/sections/CareerJourneySection';
import { workExperience } from '../data/experience';
import { educationList } from '../data/education';
import Button from '../components/ui/Button';

export default function Experience() {
  return (
    <>
      <SeoHead
        title="Experience & Education | SANGEET.DEV"
        description="Work experience in Quality Engineering, B.Tech Mechanical Engineering education, and transition into Full Stack MERN software development."
      />

      <section className="py-14 sm:py-20 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Background
            </p>
            <h1 className="fluid-hero-title font-bold text-[var(--text-primary)]">
              Experience & Education
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              My primary career focus is Full Stack &amp; Frontend Software Development, supported by
              an undergraduate engineering degree and prior industry experience in Quality
              Engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)] flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                Work Experience
              </h2>

              {workExperience.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent-primary)]">
                        {item.company}
                      </p>
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] sm:text-right">
                      <p className="font-semibold text-[var(--text-primary)]">{item.duration}</p>
                      <p>{item.tenure}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      Transferable Engineering Habits
                    </p>
                    <ul className="space-y-1.5">
                      {item.transferableSkills.map((skill) => (
                        <li
                          key={skill}
                          className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-xl font-bold text-[var(--text-primary)] flex items-center gap-2.5">
                <GraduationCap
                  className="w-5 h-5 text-[var(--accent-secondary)]"
                  aria-hidden="true"
                />
                Education
              </h2>

              {educationList.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent-secondary)]">
                        {edu.field}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
                        {edu.duration || edu.graduationYear}
                      </span>
                      <span className="rounded-lg bg-[var(--accent-primary)]/15 px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                        {edu.result}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-[var(--text-secondary)] space-y-0.5">
                    <p className="font-medium text-[var(--text-primary)]">{edu.institution}</p>
                    <p>{edu.university}</p>
                  </div>
                  <ul className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5">
                    {edu.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent-secondary)]"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-3">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Practical Software Development Experience
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  My software development experience is demonstrated directly through full-stack
                  applications including FitTrack Pro, CrewWeave, Airbnb Backend V5, and TodoFlow.
                </p>
                <Button to="/projects" variant="primary" size="sm">
                  View Project Case Studies
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CareerJourneySection />
    </>
  );
}
