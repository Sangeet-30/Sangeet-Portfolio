import { Link } from 'react-router-dom';
import { ArrowRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { workExperience } from '../../data/experience';
import { educationList } from '../../data/education';
import { certifications } from '../../data/certifications';
import { verifiedAchievements } from '../../data/achievements';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

export default function HomeOverviewBriefs() {
  const experience = workExperience[0];
  const techManthan = verifiedAchievements.find((a) => a.id === 'tech-manthan-first-prize');

  return (
    <section className="py-12 sm:py-16 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-7">
        <SectionHeading
          eyebrow="Background"
          title="Experience, Education & Credentials"
          description="Snapshot of industry experience, academic background and verified credentials — explore dedicated pages for full details."
          action={
            <Button to="/experience" variant="secondary" size="md">
              Experience &amp; Education
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Experience Brief */}
          <article className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  Experience
                </span>
                <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                  {experience.tenure}
                </span>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {experience.role}
                </h3>
                <p className="text-xs font-medium text-[var(--accent-primary)] mt-0.5">
                  {experience.company} • {experience.duration}
                </p>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                {experience.description}
              </p>
            </div>
            <div className="pt-2.5 border-t border-[var(--border-subtle)]">
              <Link
                to="/experience"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] rounded"
              >
                Full Experience Details
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Education Brief */}
          <article className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  Education
                </span>
                <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                  2017 – 2024
                </span>
              </div>
              <ul className="divide-y divide-[var(--border-subtle)] text-xs">
                {educationList.map((edu) => (
                  <li key={edu.id} className="py-1.5 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-[var(--text-primary)] truncate">
                        {edu.degree}
                      </span>
                      <span className="shrink-0 text-[11px] font-medium text-[var(--text-secondary)]">
                        {edu.graduationYear}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] truncate">
                      {edu.institution}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-2.5 border-t border-[var(--border-subtle)]">
              <Link
                to="/experience"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] rounded"
              >
                Education &amp; Timeline
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Certifications & Achievements Brief */}
          <article className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  Credentials
                </span>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  {certifications.length} Verified
                </span>
              </div>
              <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                KnowledgeGate &amp; Tech-Manthan
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {certifications.length} verified certifications across HTML, CSS, JavaScript,
                React &amp; Redux, and Node.js + Express + MongoDB.
              </p>
              {techManthan && (
                <p className="rounded-lg bg-[var(--accent-primary)]/10 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                  Award: 1st Position — Tech-Manthan (GTC, 5 Mar 2020)
                </p>
              )}
            </div>
            <div className="pt-2.5 border-t border-[var(--border-subtle)]">
              <Link
                to="/certifications"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] rounded"
              >
                View &amp; Verify Certificates
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
