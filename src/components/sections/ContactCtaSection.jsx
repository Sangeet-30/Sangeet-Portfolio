import { ArrowRight, Download, Eye, Linkedin, Mail, MapPin } from 'lucide-react';
import { personal } from '../../data/personal';
import { useResumeModal } from '../../layouts/MainLayout';
import Button from '../ui/Button';

export default function ContactCtaSection() {
  const { openResumePreview } = useResumeModal();

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-card)] via-[var(--bg-card)] to-[var(--bg-secondary)] p-5 sm:p-7">
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[var(--accent-primary)]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                Get In Touch
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Let&apos;s Build Something Together.
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg leading-relaxed">
                Open to Full Stack &amp; Frontend roles or project collaborations — reach out
                directly or view my PDF resume.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1.5">
                <Button to="/contact" variant="primary" size="sm">
                  Send a Message
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
                <Button
                  href={personal.resume.pdfPath}
                  download={personal.resume.pdfFilename}
                  variant="secondary"
                  size="sm"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  Download Resume
                </Button>
                <Button onClick={openResumePreview} variant="secondary" size="sm">
                  <Eye className="w-3.5 h-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                  View Resume
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2">
              <a
                href={personal.emailHref}
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)]/75 p-3 hover:border-[var(--accent-primary)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--text-secondary)]">Email</p>
                  <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                    {personal.email}
                  </p>
                </div>
              </a>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)]/75 p-3 hover:border-[var(--accent-primary)] transition-colors"
                >
                  <Linkedin
                    className="w-4 h-4 text-[var(--accent-secondary)] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[var(--text-secondary)]">LinkedIn</p>
                    <p className="text-xs font-semibold text-[var(--text-primary)] truncate">
                      Connect
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)]/75 p-3">
                  <MapPin
                    className="w-4 h-4 text-[var(--accent-primary)] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[var(--text-secondary)]">Location</p>
                    <p className="text-xs font-semibold text-[var(--text-primary)] truncate">
                      {personal.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
