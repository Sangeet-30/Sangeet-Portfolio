import { ArrowRight, Download, Eye, Linkedin, Mail, MapPin } from 'lucide-react';
import { personal } from '../../data/personal';
import { useResumeModal } from '../../layouts/MainLayout';
import Button from '../ui/Button';

export default function ContactCtaSection() {
  const { openResumePreview } = useResumeModal();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-card)] via-[var(--bg-card)] to-[var(--bg-secondary)] p-8 sm:p-12 lg:p-14">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[var(--accent-primary)]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                Get In Touch
              </p>
              <h2 className="fluid-section-title font-bold text-[var(--text-primary)]">
                Let&apos;s Build Something Together.
              </h2>
              <p className="text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
                Have an opportunity, project idea or development-related discussion? Feel free to
                reach out directly or download my resume.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button to="/contact" variant="primary" size="lg">
                  Send a Message
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button
                  href={personal.resume.pdfPath}
                  download={personal.resume.pdfFilename}
                  variant="secondary"
                  size="lg"
                >
                  <Download className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  Download Resume
                </Button>
                <Button onClick={openResumePreview} variant="secondary" size="lg">
                  <Eye className="w-4 h-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  View Resume
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <a
                href={personal.emailHref}
                className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-main)]/75 p-4 hover:border-[var(--accent-primary)] transition-colors"
              >
                <Mail className="w-5 h-5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-[var(--text-secondary)]">Email</p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                    {personal.email}
                  </p>
                </div>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-main)]/75 p-4 hover:border-[var(--accent-primary)] transition-colors"
              >
                <Linkedin
                  className="w-5 h-5 text-[var(--accent-secondary)] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">LinkedIn</p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Connect on LinkedIn
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-main)]/75 p-4">
                <MapPin className="w-5 h-5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">Location</p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {personal.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
