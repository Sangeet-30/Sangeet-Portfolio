import { ArrowRight, CheckCircle2, Download, Eye, Github, Linkedin } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Button from '../components/ui/Button';
import SkillsSection from '../components/sections/SkillsSection';
import CareerJourneySection from '../components/sections/CareerJourneySection';
import { personal } from '../data/personal';
import { useResumeModal } from '../layouts/MainLayout';

export default function About() {
  const { openResumePreview } = useResumeModal();

  return (
    <>
      <SeoHead
        title="About Me | SANGEET.DEV — Full Stack Developer"
        description="Learn about Sangeet's journey from Mechanical Engineering and Quality Engineering to building full-stack MERN applications."
      />

      <section className="py-14 sm:py-20 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 shadow-[var(--shadow-card)] space-y-5">
                <div className="aspect-square overflow-hidden rounded-full border-2 border-[var(--accent-primary)]/30 bg-[var(--bg-secondary)]">
                  <img
                    src={personal.profileImage}
                    alt={personal.profileAlt}
                    className="h-full w-full object-cover object-top"
                    width={480}
                    height={480}
                  />
                </div>
                <div className="text-center space-y-1">
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {personal.name}
                  </h2>
                  <p className="text-sm font-medium text-[var(--accent-primary)]">{personal.title}</p>
                  <p className="text-xs text-[var(--text-secondary)]">{personal.location}</p>
                </div>

                <div className="flex flex-col gap-2.5 pt-2">
                  <Button
                    href={personal.resume.pdfPath}
                    download={personal.resume.pdfFilename}
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download Resume
                  </Button>
                  <Button
                    onClick={openResumePreview}
                    variant="secondary"
                    size="md"
                    className="w-full"
                  >
                    <Eye className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    View Resume
                  </Button>
                </div>

                <div className="flex items-center justify-center gap-3 pt-2 border-t border-[var(--border-subtle)]">
                  <Button href={personal.github} target="_blank" variant="secondary" size="sm">
                    <Github className="w-4 h-4" aria-hidden="true" />
                    GitHub
                  </Button>
                  <Button href={personal.linkedin} target="_blank" variant="secondary" size="sm">
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                    LinkedIn
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                  About
                </p>
                <h1 className="fluid-hero-title font-bold text-[var(--text-primary)]">
                  {personal.about.heading}
                </h1>
                <div className="space-y-4 text-base text-[var(--text-secondary)] leading-relaxed pt-2">
                  {personal.about.biography.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Engineering Strengths
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {personal.about.strengths.map((s) => (
                    <div
                      key={s.title}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5"
                    >
                      <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  Technical Interests
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {personal.about.interests.map((interest) => (
                    <li
                      key={interest}
                      className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button to="/projects" variant="primary" size="md">
                  Explore Projects
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="secondary" size="md">
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CareerJourneySection />
      <SkillsSection id="skills" />
    </>
  );
}
