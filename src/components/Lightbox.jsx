import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Fullscreen poster lightbox.
 * Dark blurred plum backdrop, prev/next arrows, swipe gestures, keyboard nav,
 * close button, and intentionally ZERO text overlay.
 */
export default function Lightbox({ items, currentIndex, onClose, onChangeIndex }) {
  const prefersReduced = useReducedMotion();
  const touchStartX = useRef(null);
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;

  const goPrev = () => {
    if (!isOpen) return;
    onChangeIndex((currentIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (!isOpen) return;
    onChangeIndex((currentIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 48) return;
    if (deltaX > 0) goPrev();
    else goNext();
  };

  const currentItem = isOpen ? items[currentIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#14060E]/92 p-4 backdrop-blur-2xl sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close"
            className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6C6DC]/25 bg-[#2A0F1E]/85 text-[#F7EFF3] backdrop-blur-md transition hover:border-[#E0188F] hover:bg-[#C8128A] sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Previous arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous"
            className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6C6DC]/25 bg-[#2A0F1E]/80 text-[#F7EFF3] backdrop-blur-md transition hover:border-[#E0188F] hover:bg-[#C8128A] sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Active artwork — zero text */}
          <motion.div
            key={currentItem.id}
            onClick={(e) => e.stopPropagation()}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[88svh] max-w-[92vw] items-center justify-center overflow-hidden rounded-[22px] border border-[#F6C6DC]/18 bg-[#1E0B16] shadow-[0_32px_90px_-18px_rgba(0,0,0,0.85)]"
          >
            <img
              src={currentItem.src}
              alt="Artwork"
              className="max-h-[86svh] max-w-[88vw] object-contain"
              draggable={false}
            />
          </motion.div>

          {/* Next arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next"
            className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#F6C6DC]/25 bg-[#2A0F1E]/80 text-[#F7EFF3] backdrop-blur-md transition hover:border-[#E0188F] hover:bg-[#C8128A] sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
