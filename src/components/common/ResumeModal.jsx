import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { personal } from '../../data/personal';
import useAccessibleModal from '../../hooks/useAccessibleModal';
import Button from '../ui/Button';

export default function ResumeModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useAccessibleModal({
    isOpen,
    onClose,
    dialogRef,
    initialFocusRef: closeButtonRef,
  });

  if (!isOpen) return null;

  const modalNode = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-4xl h-[88vh] flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl overflow-hidden outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
            <div>
              <h3 id="resume-modal-title" className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                Sangeet — Resume Preview
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                ATS-friendly PDF resume
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              href={personal.resume.pdfPath}
              download={personal.resume.pdfFilename}
              variant="primary"
              size="sm"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download PDF
            </Button>
            <Button
              href={personal.resume.pdfPath}
              target="_blank"
              variant="secondary"
              size="sm"
              aria-label="Open Resume PDF in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              Open Tab
            </Button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-neutral-900">
          <iframe
            src={personal.resume.pdfPath}
            title="Sangeet Full Stack Developer Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
}
