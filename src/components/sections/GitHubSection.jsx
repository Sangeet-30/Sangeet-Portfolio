import { ArrowUpRight, GitBranch, Github } from 'lucide-react';
import { personal } from '../../data/personal';
import { githubRepositories } from '../../data/projects';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

export default function GitHubSection() {
  return (
    <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Open Source & Repositories"
          title="Featured GitHub Repositories"
          description="Explore source code, project structures, and deployed links across my public repositories."
          action={
            <Button href={personal.github} target="_blank" variant="secondary" size="md">
              <Github className="w-4 h-4" aria-hidden="true" />
              @Sangeet-30
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {githubRepositories.map((repo) => (
            <article
              key={repo.name}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 hover:border-[var(--accent-primary)]/45 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
                    <GitBranch className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    {repo.name}
                  </div>
                  <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                    Public Repo
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {repo.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                <a
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  View Repository
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline ml-auto"
                  >
                    Live Deployment
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
