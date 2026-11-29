import SeoHead from '../components/common/SeoHead';
import FeaturedProjectSpotlight from '../components/projects/FeaturedProjectSpotlight';
import AdditionalProjectsSection from '../components/sections/AdditionalProjectsSection';
import GitHubSection from '../components/sections/GitHubSection';
import { flagshipProjects } from '../data/projects';

export default function Projects() {
  return (
    <>
      <SeoHead
        title="Projects | SANGEET.DEV — MERN Stack Portfolio"
        description="Explore full-stack and backend applications built by Sangeet including CrewWeave, FitTrack Pro, TodoFlow, and Airbnb Backend V5."
      />

      <section className="py-14 sm:py-20 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Project Showcase
            </p>
            <h1 className="fluid-hero-title font-bold text-[var(--text-primary)]">
              Selected Projects & Case Studies
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Practical full-stack platforms, backend APIs, and interactive frontend builds created
              with React, Node.js, Express.js, MongoDB, Socket.IO and Tailwind CSS.
            </p>
          </div>

          <div className="space-y-10">
            {flagshipProjects.map((project, idx) => (
              <FeaturedProjectSpotlight
                key={project.id}
                project={project}
                reversed={idx % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      <AdditionalProjectsSection showAllCompact />
      <GitHubSection />
    </>
  );
}
