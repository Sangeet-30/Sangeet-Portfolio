import { ArrowLeft, Compass } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="404 — Page Not Found | SANGEET.DEV"
        description="The requested page could not be found on SANGEET.DEV."
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-4 text-center space-y-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]">
            <Compass className="w-7 h-7" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
            Error 404
          </p>
          <h1 className="fluid-hero-title font-bold text-[var(--text-primary)]">Page Not Found</h1>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            The route you opened doesn&apos;t exist or may have moved. Explore my homepage or project
            case studies below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button to="/" variant="primary" size="lg">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Home
            </Button>
            <Button to="/projects" variant="secondary" size="lg">
              View Projects
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
