import { Link } from 'react-router-dom';
import { Download, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { personal } from '../../data/personal';

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer({ onOpenResumePreview }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-[var(--text-primary)]"
            >
              <img
                src="/assets/branding/logo.svg"
                alt="SANGEET.DEV logo"
                className="h-8 w-8 rounded-lg"
                width={32}
                height={32}
              />
              <span>
                SANGEET<span className="text-[var(--accent-primary)]">.DEV</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
              {personal.footer.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={personal.emailHref}
                aria-label="Email Sangeet"
                className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-4">
              Resume & Contact
            </h3>
            <div className="flex flex-col gap-2.5">
              <a
                href={personal.resume.pdfPath}
                download={personal.resume.pdfFilename}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download Resume
              </a>
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                View Resume
              </button>
            </div>
            <p className="text-xs text-[var(--text-secondary)] pt-1">
              {personal.location} •{' '}
              <a href={personal.emailHref} className="hover:text-[var(--text-primary)] underline">
                {personal.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <p>© {year} SANGEET. All rights reserved.</p>
          <p>Full Stack Developer | MERN Stack • New Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
