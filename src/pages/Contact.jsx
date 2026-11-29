import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Button from '../components/ui/Button';
import { personal } from '../data/personal';
import { useResumeModal } from '../layouts/MainLayout';

const FORMSPREE_ENDPOINT = (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim();

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  companyTrap: '', // honeypot spam field
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export default function Contact({ endpoint = FORMSPREE_ENDPOINT }) {
  const { openResumePreview } = useResumeModal();
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | fallback | error
  const [statusMessage, setStatusMessage] = useState('');
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState('');
  const lastSubmittedSignatureRef = useRef('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check
    if (values.companyTrap.trim()) {
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFallbackMailtoUrl('');
      setStatus('error');
      setStatusMessage('Please fix the highlighted fields before submitting.');
      return;
    }

    const signature = `${values.email.trim()}|${values.subject.trim()}|${values.message.trim()}`;
    if (signature === lastSubmittedSignatureRef.current) {
      setStatus('error');
      setStatusMessage('This message was already submitted. Please edit your message to send another.');
      return;
    }

    if (!endpoint) {
      const mailtoHref = buildMailtoUrl();
      setFallbackMailtoUrl(mailtoHref);
      setStatus('fallback');
      setStatusMessage(
        'Direct web form delivery is not configured in this build. Use the pre-filled email button below to send your message in your email app.'
      );
      return;
    }

    try {
      setStatus('loading');
      setStatusMessage('');
      setFallbackMailtoUrl('');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      lastSubmittedSignatureRef.current = signature;
      setStatus('success');
      setStatusMessage('Thank you! Your message has been sent successfully.');
      setValues(initialForm);
      setErrors({});
    } catch {
      setFallbackMailtoUrl(buildMailtoUrl());
      setStatus('error');
      setStatusMessage(
        'Unable to send via the form service right now. You can retry or email kumarsangeet724@gmail.com directly below.'
      );
    }
  };

  return (
    <>
      <SeoHead
        title="Contact | SANGEET.DEV — Full Stack Developer"
        description="Contact Sangeet for Full Stack Developer or Frontend Developer opportunities, project inquiries, or technical discussions."
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Contact
            </p>
            <h1 className="fluid-hero-title font-bold text-[var(--text-primary)]">
              Let&apos;s Build Something Together.
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Have an opportunity, project idea or development-related discussion? Feel free to get
              in touch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  Direct Contact Details
                </h2>

                <a
                  href={personal.emailHref}
                  className="flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3.5 hover:border-[var(--accent-primary)] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[var(--text-secondary)]">Email</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                      {personal.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3.5">
                  <MapPin className="w-5 h-5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[var(--text-secondary)]">Location</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {personal.location}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2.5 pt-1">
                  <Button
                    href={personal.linkedin}
                    target="_blank"
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                    LinkedIn
                  </Button>
                  <Button
                    href={personal.github}
                    target="_blank"
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    GitHub
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3">
                <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Resume
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Download or view the ATS-friendly PDF resume.
                </p>
                <div className="flex flex-col gap-2.5">
                  <Button
                    href={personal.resume.pdfPath}
                    download={personal.resume.pdfFilename}
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download Resume
                  </Button>
                  <Button
                    onClick={openResumePreview}
                    variant="secondary"
                    size="md"
                    className="w-full"
                  >
                    <Eye className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    View Resume
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    Send a Message
                  </h2>
                  {!endpoint && (
                    <span className="rounded-md bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                      Mailto fallback active
                    </span>
                  )}
                </div>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyTrap">Company</label>
                  <input
                    id="companyTrap"
                    name="companyTrap"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.companyTrap}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={handleChange}
                    placeholder="Full Stack Developer Role / Project Inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or collaboration..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent-primary)] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {statusMessage && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
                      status === 'success'
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : status === 'fallback'
                          ? 'border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary)]/10 text-[var(--text-primary)]'
                          : 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="space-y-2">
                      <p>{statusMessage}</p>
                      {fallbackMailtoUrl && (status === 'fallback' || status === 'error') && (
                        <a
                          href={fallbackMailtoUrl}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95 transition-opacity"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          Open Pre-filled Email Draft
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'loading'}
                    className="disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {status === 'loading'
                      ? 'Sending...'
                      : endpoint
                        ? 'Send Message'
                        : 'Compose Email Draft'}
                  </Button>
                  <a
                    href={personal.emailHref}
                    className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4"
                  >
                    Or email directly
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
