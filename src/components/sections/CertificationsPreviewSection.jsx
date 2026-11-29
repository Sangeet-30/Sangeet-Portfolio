import { useState } from 'react';
import { ArrowRight, Award, Download, ExternalLink } from 'lucide-react';
import { certifications } from '../../data/certifications';
import { verifiedAchievements } from '../../data/achievements';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';
import LightboxModal from '../common/LightboxModal';

export default function CertificationsPreviewSection() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const previewItems = certifications.map((c) => ({
    src: c.previewImage,
    title: `${c.title} — ${c.issuer} (${c.score})`,
    caption: `Issued ${c.issueDate} • Certificate ID: ${c.certificateId}`,
  }));

  return (
    <>
      <section className="py-16 sm:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications & Verified Achievements"
            description="Five KnowledgeGate certifications with original PDF documents, scores, and public verification links."
            action={
              <Button to="/certifications" variant="secondary" size="md">
                View All Certifications
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.slice(0, 3).map((cert, idx) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden hover:border-[var(--accent-primary)]/45 transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={`Preview ${cert.title} certificate`}
                    className="block w-full bg-white border-b border-[var(--border-subtle)] cursor-pointer overflow-hidden"
                  >
                    <img
                      src={cert.previewImage}
                      alt={`${cert.title} certificate issued by ${cert.issuer}`}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--accent-primary)]">
                        {cert.issuer}
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        Score: {cert.score}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">Issued {cert.issueDate}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 flex flex-wrap items-center gap-2">
                  <Button href={cert.pdfPath} target="_blank" variant="secondary" size="sm">
                    View PDF
                  </Button>
                  <Button
                    href={cert.pdfPath}
                    download={cert.pdfFilename}
                    variant="secondary"
                    size="sm"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    PDF
                  </Button>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Verify
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {verifiedAchievements.map((ach) => (
            <div
              key={ach.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/15 text-[var(--accent-primary)]">
                <Award className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  Verified Achievement • {ach.date}
                </p>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {ach.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">{ach.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LightboxModal
        items={previewItems}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
