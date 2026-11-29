import { useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import useAccessibleModal from '../../hooks/useAccessibleModal';

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && items && items[currentIndex];
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  const handleKeyDownExtra = useCallback(
    (e) => {
      if (!items || items.length <= 1) return;
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
    },
    [currentIndex, items, onNavigate]
  );

  useAccessibleModal({
    isOpen: Boolean(isOpen),
    onClose,
    dialogRef,
    initialFocusRef: closeButtonRef,
    onKeyDownExtra: handleKeyDownExtra,
  });

  if (!isOpen) return null;

  const current = items[currentIndex];

  const modalNode = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0e0e16] overflow-hidden shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10">
          <div className="min-w-0">
            <p id="lightbox-modal-title" className="text-sm font-semibold text-white truncate">
              {current.title}
            </p>
            {current.caption && (
              <p className="text-xs text-zinc-400 truncate mt-0.5">{current.caption}</p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-black flex items-center justify-center max-h-[76vh]">
          <img
            src={current.src}
            alt={current.title || 'Preview image'}
            className="max-h-[76vh] w-auto object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white border border-white/15 hover:bg-black/85 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white border border-white/15 hover:bg-black/85 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
}
