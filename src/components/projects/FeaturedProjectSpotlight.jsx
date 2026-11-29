import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, BookOpen, Check, Expand, Github } from 'lucide-react';
import Button from '../ui/Button';
import LightboxModal from '../common/LightboxModal';

export default function FeaturedProjectSpotlight({
  project,
  reversed = false,
  compact = false,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const isFitTrack = project.id === 'fittrack-pro';
  const accentColor = project.brandAccent || '#8B5CF6';

  if (compact) {
    const visibleTech = project.techStack.slice(0, 4);
    const extraTechCount = Math.max(0, project.techStack.length - visibleTech.length);

    return (
      <>
        <motion.article
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent-primary)]/45"
        >
          <div className="space-y-3.5">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label={`Inspect ${project.title} showcase screenshots`}
              className="relative block w-full overflow-hidden rounded-xl border border-white/10 text-left cursor-pointer focus-visible:outline-2"
              style={{ backgroundColor: project.brandSurface || '#0B0B12' }}
            >
              <img
                src={project.showcaseImage}
                alt={`${project.title} — ${project.category} showcase`}
                loading="lazy"
                className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span
                className="absolute top-2.5 left-2.5 rounded-md px-2 py-0.5 text-[11px] font-bold tracking-wider text-white"
                style={{ backgroundColor: accentColor }}
              >
                PROJECT {project.number}
              </span>
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md border border-white/15">
                <Expand className="w-3 h-3" aria-hidden="true" />
                {project.screenshots.length} shots
              </span>
            </button>

            <div className="space-y-1.5">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="text-xs font-medium mt-0.5" style={{ color: accentColor }}>
                  {project.category}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                {project.shortDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
              {extraTechCount > 0 && (
                <span className="rounded-md border border-dashed border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                  +{extraTechCount} more
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
            <Button to={project.route} variant="primary" size="sm">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Case Study
            </Button>
            <Button href={project.liveUrl} target="_blank" variant="secondary" size="sm">
              Live Demo
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
            <Button href={project.githubUrl} target="_blank" variant="secondary" size="sm">
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              GitHub
            </Button>
          </div>
        </motion.article>

        <LightboxModal
          items={project.screenshots}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      </>
    );
  }

  return (
    <>
      <motion.article
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="group rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-8 lg:p-10 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent-primary)]/45"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label={`Inspect ${project.title} showcase screenshots`}
              className="relative block w-full overflow-hidden rounded-2xl border border-white/10 text-left cursor-pointer focus-visible:outline-2"
              style={{ backgroundColor: project.brandSurface || '#0B0B12' }}
            >
              <img
                src={project.showcaseImage}
                alt={`${project.title} — ${project.category} showcase`}
                loading="lazy"
                className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md border border-white/15">
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                Inspect Gallery ({project.screenshots.length})
              </span>
            </button>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {project.screenshots.slice(1, 4).map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx + 1)}
                  aria-label={`View ${shot.title}`}
                  className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
                >
                  <img
                    src={shot.src}
                    alt={shot.title}
                    loading="lazy"
                    className="w-full aspect-video object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
            <div className="flex items-center gap-3">
              <span
                className="inline-flex items-center justify-center rounded-lg px-2.5 py-1 text-xs font-bold tracking-wider text-white"
                style={{ backgroundColor: accentColor }}
              >
                PROJECT {project.number}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                {isFitTrack ? 'Black · Red · White' : 'Purple · White'}
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium" style={{ color: accentColor }}>
                {project.category}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.shortDescription}
            </p>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2.5">
                Key Highlights
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-[var(--text-primary)]">
                {project.features.slice(0, 6).map((feat) => (
                  <li key={feat} className="flex items-start gap-1.5">
                    <Check
                      className="w-3.5 h-3.5 shrink-0 mt-0.5"
                      style={{ color: accentColor }}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Button to={project.route} variant="primary" size="md">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Case Study
              </Button>
              <Button href={project.liveUrl} target="_blank" variant="secondary" size="md">
                Live Demo
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button href={project.githubUrl} target="_blank" variant="secondary" size="md">
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub
              </Button>
            </div>
          </div>
        </div>
      </motion.article>

      <LightboxModal
        items={project.screenshots}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
