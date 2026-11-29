import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Expand,
  Github,
  Layers,
  Lightbulb,
  Lock,
  Server,
  Wrench,
} from 'lucide-react';
import SeoHead from '../common/SeoHead';
import LightboxModal from '../common/LightboxModal';
import Button from '../ui/Button';
import { allCaseStudyProjects } from '../../data/projects';

export default function CaseStudyView({ projectId }) {
  const currentIndex = allCaseStudyProjects.findIndex((p) => p.id === projectId);
  const project = allCaseStudyProjects[currentIndex] || allCaseStudyProjects[0];
  const prevProject =
    allCaseStudyProjects[(currentIndex - 1 + allCaseStudyProjects.length) % allCaseStudyProjects.length];
  const nextProject = allCaseStudyProjects[(currentIndex + 1) % allCaseStudyProjects.length];

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const screenshots = project.screenshots || [];
  const accent = project.brandAccent || 'var(--accent-primary)';

  return (
    <>
      <SeoHead
        title={`${project.title} Case Study | SANGEET.DEV`}
        description={project.shortDescription}
        image={project.showcaseImage}
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Project Hero */}
          <header className="space-y-6 border-b border-[var(--border-subtle)] pb-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button to="/projects" variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                All Projects
              </Button>
              <span
                className="rounded-lg px-3 py-1 text-xs font-bold text-white"
                style={{ backgroundColor: accent }}
              >
                CASE STUDY {project.number}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                {project.category}
              </p>
              <h1 className="fluid-hero-title font-bold text-[var(--text-primary)]">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                {project.shortDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button href={project.liveUrl} target="_blank" variant="primary" size="lg">
                Live Demo
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button href={project.githubUrl} target="_blank" variant="secondary" size="lg">
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub Repository
              </Button>
            </div>
          </header>

          {/* Screenshots Gallery (for projects with supplied visual assets) */}
          {screenshots.length > 0 && (
            <section className="space-y-5">
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Application Screenshots
              </h2>
              <div
                className={`grid grid-cols-1 gap-5 ${
                  screenshots.length >= 4 ? 'md:grid-cols-3' : 'md:grid-cols-2'
                }`}
              >
                {screenshots.map((shot, idx) => (
                  <figure
                    key={shot.src}
                    className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden ${
                      idx === 0
                        ? screenshots.length >= 4
                          ? 'md:col-span-3'
                          : 'md:col-span-2'
                        : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Zoom ${shot.title}`}
                      className="group relative block w-full cursor-pointer overflow-hidden bg-black"
                    >
                      <img
                        src={shot.src}
                        alt={shot.title}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-black/75 px-3 py-1 text-xs font-medium text-white border border-white/15">
                        <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                        Zoom
                      </span>
                    </button>
                    <figcaption className="p-4 space-y-1">
                      <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {shot.title}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">{shot.caption}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Problem & Solution */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Problem Addressed
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.caseStudy.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Engineering Solution
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>
          </section>

          {/* Features */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Implemented Features
            </h2>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Architecture Layers */}
          <section className="space-y-5">
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              System Architecture &amp; Implementation
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-2.5">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  Frontend Implementation
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.caseStudy.frontendImplementation}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-2.5">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Server className="w-4 h-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  Backend Implementation
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.caseStudy.backendImplementation}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-2.5">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  Database Implementation
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.caseStudy.databaseImplementation}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-2.5">
                <h3 className="font-display text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-500" aria-hidden="true" />
                  Authentication &amp; Security
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.caseStudy.authAndSecurity}
                </p>
              </div>
            </div>
          </section>

          {/* Technical Decisions & Challenges */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                Technical Decisions
              </h2>
              <ul className="space-y-3">
                {project.caseStudy.technicalDecisions.map((dec) => (
                  <li
                    key={dec}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{dec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Challenges &amp; Solutions
              </h2>
              <div className="space-y-4">
                {project.caseStudy.challengesAndSolutions.map((item) => (
                  <div
                    key={item.challenge}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-4 space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-[var(--text-primary)]">
                      Challenge: {item.challenge}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      Solution: {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* What I Learned */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
              What I Learned
            </h2>
            <ul className="space-y-2.5">
              {project.caseStudy.whatILearned.map((lesson) => (
                <li
                  key={lesson}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-secondary)]"
                    aria-hidden="true"
                  />
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Previous / Next Navigation */}
          <nav
            aria-label="Project navigation"
            className="pt-8 border-t border-[var(--border-subtle)] grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <Button
              to={prevProject.route}
              variant="secondary"
              size="lg"
              className="justify-between w-full"
            >
              <span className="inline-flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous: {prevProject.title}</span>
              </span>
            </Button>
            <Button
              to={nextProject.route}
              variant="secondary"
              size="lg"
              className="justify-between w-full"
            >
              <span>Next: {nextProject.title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </nav>
        </div>
      </article>

      <LightboxModal
        items={screenshots}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
