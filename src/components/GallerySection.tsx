import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/cafeData';
import { SafeImage } from './SafeImage';

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTriggerRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const restoreTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (restoreTimerRef.current !== null) {
        window.clearTimeout(restoreTimerRef.current);
      }
    };
  }, []);

  const openLightbox = (index: number) => {
    lastTriggerRef.current = index;
    setSelectedIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    const restoreIndex = lastTriggerRef.current;
    if (restoreIndex !== null) {
      if (restoreTimerRef.current !== null) {
        window.clearTimeout(restoreTimerRef.current);
      }
      restoreTimerRef.current = window.setTimeout(() => {
        triggerRefs.current[restoreIndex]?.focus();
        restoreTimerRef.current = null;
      }, 0);
    }
  }, []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="py-section lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-secondary">
            Ambience &amp; Gallery
          </span>
          <h2 className="font-headline text-headline-lg text-espresso">Inside MB's Cafe</h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Real moments from MB's Cafe in Chakan—illuminated arches, turquoise seating, walnut wood
            celebration backdrops, and freshly prepared food.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.caption}
              ref={(el) => {
                triggerRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => openLightbox(idx)}
              aria-label={`View photo: ${item.caption}`}
              className={`${item.spanClass} group relative rounded-lg overflow-hidden bg-light-surface-container text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2`}
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                className={`w-full h-full object-cover ${item.imageClass ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105`}
                fallbackLabel={item.caption}
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-light-surface-card/95 px-3.5 py-1.5 font-label text-label-sm text-espresso shadow-sm">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 bg-espresso/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeLightbox}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-light-surface-card/95 text-espresso flex items-center justify-center hover:bg-amber-tint transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-light-surface-card/95 text-espresso flex items-center justify-center hover:bg-amber-tint transition-colors cursor-pointer z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col gap-3 items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[75vh] aspect-[4/3] rounded-lg overflow-hidden bg-espresso shadow-2xl">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                className="w-full h-full object-contain"
                fallbackLabel={activeItem.caption}
                loading="eager"
              />
            </div>
            <div className="flex items-center justify-between w-full text-warm-cream px-1">
              <span className="font-title text-title-md">{activeItem.caption}</span>
              <span
                aria-live="polite"
                className="font-label text-label-md text-warm-cream/80 tabular-nums"
              >
                {(selectedIndex ?? 0) + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-light-surface-card/95 text-espresso flex items-center justify-center hover:bg-amber-tint transition-colors cursor-pointer z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
