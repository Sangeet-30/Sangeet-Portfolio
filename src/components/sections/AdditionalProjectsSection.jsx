import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Expand, FolderGit2, Github } from 'lucide-react';
import { additionalProjects, compactProjects } from '../../data/projects';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import LightboxModal from '../common/LightboxModal';

export default function AdditionalProjectsSection({ showAllCompact = false }) {
  const displayedCompact = showAllCompact ? compactProjects : compactProjects.slice(0, 4);
  const [lightboxData, setLightboxData] = useState({ items: [], index: null });

  return (
    <>
      <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="More Engineering Work"
            title="Additional Full-Stack & Backend Projects"
            description="Deployed backend APIs, server workflows, and full-stack CRUD applications alongside focused frontend builds."
            action={
              !showAllCompact && (
                <Button to="/projects" variant="secondary" size="md">
                  View All Projects
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              )
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {additionalProjects.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden hover:border-[var(--accent-primary)]/50 transition-colors"
              >
                <div>
                  {proj.showcaseImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxData({
                          items: proj.screenshots || [
                            { src: proj.showcaseImage, title: proj.title, caption: proj.category },
                          ],
                          index: 0,
                        })
                      }
                      aria-label={`Inspect ${proj.title} screenshot`}
                      className="group relative block w-full border-b border-[var(--border-subtle)] bg-black overflow-hidden cursor-pointer"
                    >
                      <img
                        src={proj.showcaseImage}
                        alt={`${proj.title} live application preview`}
                        loading="lazy"
                        className="w-full aspect-video object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white border border-white/15">
                        <Expand className="w-3 h-3" aria-hidden="true" />
                        Preview
                      </span>
                    </button>
                  )}

                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-[var(--accent-primary)]/12 px-2.5 py-1 text-xs font-semibold text-[var(--accent-primary)]">
                        PROJECT {proj.number}
                      </span>
                      <span className="text-xs text-[var(--text-secondary)]">{proj.category}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {proj.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2.5">
                  <Button to={proj.route} variant="primary" size="sm">
                    Case Study
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                  <Button href={proj.liveUrl} target="_blank" variant="secondary" size="sm">
                    Live Demo
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                  <Button href={proj.githubUrl} target="_blank" variant="secondary" size="sm">
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    GitHub
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {showAllCompact
                  ? 'Frontend & JavaScript Practice Builds'
                  : 'Selected Frontend Practice Builds'}
              </h3>
              <div className="flex items-center gap-4">
                {!showAllCompact && (
                  <Button to="/projects" variant="ghost" size="sm">
                    See all {compactProjects.length} builds
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                )}
                <a
                  href="https://github.com/Sangeet-30"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)] hover:underline"
                >
                  Browse GitHub Profile
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {displayedCompact.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 hover:border-[var(--accent-primary)]/45 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                        {item.category}
                      </span>
                      <FolderGit2 className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
                    </div>
                    <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} Live Demo`}
                          className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[var(--accent-primary)] hover:underline"
                        >
                          Live
                          <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.title} on GitHub`}
                        className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={lightboxData.items}
        currentIndex={lightboxData.index}
        onClose={() => setLightboxData({ items: [], index: null })}
        onNavigate={(idx) => setLightboxData((prev) => ({ ...prev, index: idx }))}
      />
    </>
  );
}
