import { ArrowRight, Download, Eye } from 'lucide-react';
import { personal } from '../../data/personal';
import { useResumeModal } from '../../layouts/MainLayout';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

export default function AboutPreviewSection() {
  const { openResumePreview } = useResumeModal();

  return (
    <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="About"
          title={personal.about.heading}
          description="Mechanical Engineering foundation meets Quality Engineering rigor and full-stack web development."
          action={
            <Button to="/about" variant="secondary" size="md">
              Full Biography
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm">
              <div className="aspect-square overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <img
                  src={personal.profileImage}
                  alt={personal.profileAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                  width={400}
                  height={400}
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                <Button
                  href={personal.resume.pdfPath}
                  download={personal.resume.pdfFilename}
                  variant="primary"
                  size="sm"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download Resume
                </Button>
                <Button onClick={openResumePreview} variant="secondary" size="sm">
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  View Resume
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {personal.about.biography.slice(0, 4).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {personal.about.strengths.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4"
                >
                  <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
