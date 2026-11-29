import { ArrowRight, ArrowUpRight, GitBranch, Github } from 'lucide-react';
import { personal } from '../../data/personal';
import { githubRepositories } from '../../data/projects';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

export default function GitHubSection({ compactHome = false }) {
  const visibleRepos = compactHome ? githubRepositories.slice(0, 2) : githubRepositories;

  return (
    <section id="github-repos" className="py-16 sm:py-20 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeading
          eyebrow="Open Source & Repositories"
          title="Featured GitHub Repositories"
          description={
            compactHome
              ? 'Selected public repositories with source code and live deployments.'
              : 'Explore source code, project structures, and deployed links across my public repositories.'
          }
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              {compactHome && (
                <Button to="/projects#github-repos" variant="secondary" size="md">
                  All Repositories
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              )}
              <Button href={personal.github} target="_blank" variant="secondary" size="md">
                <Github className="w-4 h-4" aria-hidden="true" />
                @Sangeet-30
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleRepos.map((repo) => {
            const tags = compactHome ? repo.tags.slice(0, 3) : repo.tags;
            return (
              <article
                key={repo.name}
                className={`flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] ${
                  compactHome ? 'p-4 sm:p-5' : 'p-6'
                } hover:border-[var(--accent-primary)]/45 transition-colors`}
              >
                <div className={compactHome ? 'space-y-2' : 'space-y-3'}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      <GitBranch className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {repo.name}
                    </div>
                    {!compactHome && (
                      <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                        Public Repo
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[var(--text-secondary)] leading-relaxed ${
                      compactHome ? 'text-xs line-clamp-2' : 'text-sm'
                    }`}
                  >
                    {repo.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`${
                    compactHome ? 'mt-3.5 pt-3' : 'mt-5 pt-4'
                  } border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3`}
                >
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    {compactHome ? 'Repo' : 'View Repository'}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline ml-auto"
                    >
                      {compactHome ? 'Live' : 'Live Deployment'}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
