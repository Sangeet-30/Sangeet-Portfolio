import { ArrowRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { workExperience } from '../../data/experience';
import { educationList } from '../../data/education';
import { certifications } from '../../data/certifications';
import { verifiedAchievements } from '../../data/achievements';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

export default function HomeOverviewBriefs() {
  const experience = workExperience[0];

  return (
    <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Background & Credentials"
          title="Experience, Education & Certifications"
          description="Concise overview of my engineering background, formal education, and verified KnowledgeGate credentials."
          action={
            <Button to="/experience" variant="secondary" size="md">
              Experience &amp; Education
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Experience Brief */}
          <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  Experience
                </span>
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  {experience.tenure}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {experience.role}
              </h3>
              <p className="text-xs font-medium text-[var(--accent-primary)]">
                {experience.company} • {experience.duration}
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {experience.description}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
              <Button to="/experience" variant="secondary" size="sm" className="w-full">
                View Experience Details
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </div>
          </article>

          {/* Education Brief (B.Tech + Diploma + Matriculation) */}
          <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                Education
              </span>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                B.Tech, Diploma &amp; Schooling
              </h3>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                {educationList.map((edu) => (
                  <li
                    key={edu.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-2.5"
                  >
                    <p className="font-semibold text-[var(--text-primary)]">{edu.degree}</p>
                    <p className="mt-0.5">
                      {edu.institution} • {edu.duration}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
              <Button to="/experience" variant="secondary" size="sm" className="w-full">
                Full Education Details
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </div>
          </article>

          {/* Certifications & Achievements Brief */}
          <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  Credentials &amp; Awards
                </span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  5 Verified
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                KnowledgeGate &amp; Tech-Manthan
              </h3>
              <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                {certifications.map((cert) => (
                  <li key={cert.id} className="flex items-center justify-between gap-2">
                    <span className="truncate text-[var(--text-primary)] font-medium">
                      {cert.title}
                    </span>
                    <span className="shrink-0 font-semibold text-emerald-700 dark:text-emerald-300">
                      {cert.score}
                    </span>
                  </li>
                ))}
              </ul>
              {verifiedAchievements.find((a) => a.id === 'tech-manthan-first-prize') && (
                <p className="rounded-lg bg-[var(--accent-primary)]/10 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                  Award: 1st Position — Tech-Manthan (GTC, 5 Mar 2020)
                </p>
              )}
              <div className="grid grid-cols-5 gap-1.5 pt-0.5">
                {certifications.map((cert) => (
                  <img
                    key={cert.id}
                    src={cert.previewImage}
                    alt={`${cert.title} certificate issued by ${cert.issuer} (${cert.score})`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded border border-[var(--border-subtle)] object-cover bg-white"
                  />
                ))}
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
              <Button to="/certifications" variant="secondary" size="sm" className="w-full">
                View &amp; Verify Certificates
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
