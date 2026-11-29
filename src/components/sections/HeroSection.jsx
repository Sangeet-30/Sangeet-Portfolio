import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { personal } from '../../data/personal';
import { useResumeModal } from '../../layouts/MainLayout';
import Button from '../ui/Button';

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const { openResumePreview } = useResumeModal();

  const containerMotion = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  const portraitMotion = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.96 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-[0.28]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 left-1/3 h-[420px] w-[420px] rounded-full bg-[var(--accent-primary)]/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/6 h-[320px] w-[320px] rounded-full bg-[var(--accent-secondary)]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div {...containerMotion} className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {personal.hero.eyebrow}
              </span>
              <span className="text-[var(--border-subtle)]">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
                {personal.location}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="fluid-hero-title font-bold text-[var(--text-primary)] tracking-tight">
                {personal.hero.headlineStart}{' '}
                <span className="text-gradient-brand">{personal.hero.headlineAccent}</span>
              </h1>
              <p className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                {personal.title}
                <span className="text-[var(--text-secondary)] font-normal">
                  {' '}
                  • {personal.secondaryTitle}
                </span>
              </p>
            </div>

            <p className="max-w-2xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {personal.hero.description}
            </p>

            <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {personal.availability}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button to="/projects" variant="primary" size="lg">
                Explore Projects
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
              <Button to="/contact" variant="secondary" size="lg">
                Contact Me
              </Button>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={personal.emailHref}
                aria-label="Email Sangeet"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email
              </a>
            </div>
          </motion.div>

          <motion.div {...portraitMotion} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px]">
              <div
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[var(--accent-primary)]/25 via-transparent to-[var(--accent-secondary)]/20 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5 shadow-2xl">
                <div className="aspect-square overflow-hidden rounded-full border-2 border-[var(--accent-primary)]/35 bg-[var(--bg-secondary)]">
                  <img
                    src={personal.profileImage}
                    alt={personal.profileAlt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                    width={512}
                    height={512}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3">
                  <div>
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {personal.name}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">MERN Stack Developer</p>
                  </div>
                  <span className="rounded-lg bg-[var(--accent-primary)]/15 px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-primary)]">
                    New Delhi
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
