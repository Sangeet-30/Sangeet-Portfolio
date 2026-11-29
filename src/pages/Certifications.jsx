import { useState } from 'react';
import { Award, Clock, Download, Expand, ExternalLink, FileCheck2 } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import LightboxModal from '../components/common/LightboxModal';
import Button from '../components/ui/Button';
import { certifications } from '../data/certifications';
import { editableAchievementSlots, verifiedAchievements } from '../data/achievements';

export default function Certifications() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const previewItems = certifications.map((c) => ({
    src: c.previewImage,
    title: `${c.title} — ${c.issuer} (${c.score})`,
    caption: `Issued ${c.issueDate} • Certificate ID: ${c.certificateId}`,
  }));

  return (
    <>
      <SeoHead
        title="Certifications & Achievements | SANGEET.DEV"
        description="Verified KnowledgeGate certifications in React & Redux, Node.js + Express.js + MongoDB, JavaScript, CSS, and HTML with original PDF downloads."
      />

      <section className="py-14 sm:py-20 border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Verified Credentials
            </p>
            <h1 className="fluid-hero-title font-bold text-[var(--text-primary)]">
              Certifications &amp; Achievements
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Original KnowledgeGate completion certificates with verified assessment scores, issue
              dates, PDF previews, downloads, and public verification links.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden shadow-sm hover:border-[var(--accent-primary)]/45 transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${cert.title} certificate preview`}
                    className="group relative block w-full bg-white border-b border-[var(--border-subtle)] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={cert.previewImage}
                      alt={`${cert.title} certificate issued by ${cert.issuer}`}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white">
                      <Expand className="w-3 h-3" aria-hidden="true" />
                      Zoom
                    </span>
                  </button>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                        {cert.issuer}
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        Score: {cert.score}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </h2>

                    <div className="text-xs text-[var(--text-secondary)] space-y-1">
                      <p>Issued on {cert.issueDate}</p>
                      <p className="font-mono text-[11px] break-all">{cert.certificateId}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cert.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                  <Button href={cert.pdfPath} target="_blank" variant="primary" size="sm">
                    View Certificate
                  </Button>
                  <Button
                    href={cert.pdfPath}
                    download={cert.pdfFilename}
                    variant="secondary"
                    size="sm"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Download
                  </Button>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    Verify
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-5 pt-4">
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2.5">
              <Award className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />
              Achievements
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {verifiedAchievements.map((item) => {
                const isVerified = item.status === 'verified';
                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        {isVerified ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                            <Clock className="w-4 h-4" aria-hidden="true" />
                            Confirmation Pending
                          </span>
                        )}
                        <span className="text-xs text-[var(--text-secondary)]">{item.date}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      {item.projectTitle && (
                        <p className="text-xs font-medium text-[var(--accent-primary)]">
                          Project: {item.projectTitle} • {item.context}
                        </p>
                      )}
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    {item.linkedinUrl && (
                      <div className="pt-2 border-t border-[var(--border-subtle)]">
                        <Button href={item.linkedinUrl} target="_blank" variant="secondary" size="sm">
                          View on LinkedIn
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </Button>
                      </div>
                    )}
                  </article>
                );
              })}

              {editableAchievementSlots.length > 0 &&
                editableAchievementSlots.map((slot) => (
                  <article
                    key={slot.id}
                    className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-6 space-y-2"
                  >
                    <span className="inline-block rounded-md bg-[var(--accent-primary)]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                      Editable Slot
                    </span>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {slot.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{slot.note}</p>
                  </article>
                ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={previewItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
