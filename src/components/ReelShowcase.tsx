import React, { useRef, useState } from 'react';
import { AlertCircle, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { CAFE_REELS } from '../data/cafeData';
import { SafeImage } from './SafeImage';

export const ReelShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlayNext, setAutoPlayNext] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeReel = CAFE_REELS[activeIndex];

  const selectReel = (index: number, shouldAutoPlay = false) => {
    setActiveIndex(index);
    setAutoPlayNext(shouldAutoPlay);
    setVideoError(false);
  };

  const handlePrev = () => {
    selectReel((activeIndex - 1 + CAFE_REELS.length) % CAFE_REELS.length, true);
  };

  const handleNext = () => {
    selectReel((activeIndex + 1) % CAFE_REELS.length, true);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = CAFE_REELS.length;
    let nextIndex = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % total;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + total) % total;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = total - 1;

    if (nextIndex !== -1) {
      event.preventDefault();
      selectReel(nextIndex, false);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-page-margin mt-section-lg flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-sm text-center items-center">
        <span className="font-label text-label-md text-light-secondary">Best Moments Reels</span>
        <h2 className="font-headline text-headline-lg text-espresso">
          Life Looks Better at MB's.
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
          Watch all {CAFE_REELS.length} real video reels from MB's Cafe in Chakan—from interior
          walkthroughs and sizzling fries to birthday celebrations.
        </p>
      </div>

      <div className="bg-espresso rounded-xl p-gutter-md sm:p-gutter-lg lg:p-gutter-xl shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        {/* Active 9:16 video player */}
        <div
          id="reel-panel"
          role="tabpanel"
          aria-labelledby={`reel-tab-${activeReel.id}`}
          className="lg:col-span-5 flex flex-col items-center gap-gutter-md"
        >
          <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-lg overflow-hidden bg-black shadow-2xl border border-warm-cream/15">
            {videoError ? (
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                <SafeImage
                  src={activeReel.poster}
                  alt={activeReel.alt}
                  className="absolute inset-0 w-full h-full object-cover opacity-40"
                  fallbackLabel={activeReel.title}
                />
                <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center text-warm-cream">
                  <AlertCircle className="w-8 h-8 text-golden-amber" aria-hidden="true" />
                  <p className="font-body text-body-sm">
                    This reel could not load right now.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setVideoError(false);
                      setRetryCount((prev) => prev + 1);
                      setAutoPlayNext(true);
                    }}
                    className="rounded-full bg-golden-amber text-espresso px-4 py-2 font-label text-label-md hover:bg-amber-tint transition-colors cursor-pointer"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            ) : (
              <video
                key={`${activeReel.videoSrc}-${retryCount}`}
                src={activeReel.videoSrc}
                poster={activeReel.poster}
                controls
                autoPlay={autoPlayNext}
                playsInline
                preload="metadata"
                aria-label={activeReel.title}
                onError={() => setVideoError(true)}
                className="w-full h-full object-cover bg-black"
              />
            )}
          </div>

          <div className="w-full max-w-[340px] flex items-center justify-between gap-3 text-warm-cream">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reel"
              className="w-10 h-10 rounded-full bg-warm-cream/10 hover:bg-warm-cream/20 text-warm-cream flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-amber"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center min-w-0">
              <p className="font-label text-label-sm text-golden-amber">
                {activeReel.label} · {activeReel.duration} · {activeIndex + 1} / {CAFE_REELS.length}
              </p>
              <h3 className="font-title text-title-md text-warm-cream truncate">
                {activeReel.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reel"
              className="w-10 h-10 rounded-full bg-warm-cream/10 hover:bg-warm-cream/20 text-warm-cream flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-amber"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <p className="font-body text-body-sm text-warm-cream/80 text-center max-w-[340px]">
            {activeReel.subtitle}
          </p>
        </div>

        {/* Reel Playlist */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-1 pb-1 border-b border-warm-cream/15">
            <span className="font-label text-label-md text-golden-amber">
              All {CAFE_REELS.length} Café Reels
            </span>
            <span className="font-body text-body-sm text-warm-cream/70">
              Tap any reel to watch
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Café video reels"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 max-h-[540px] lg:overflow-y-auto pr-1"
          >
            {CAFE_REELS.map((reel, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={reel.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`reel-tab-${reel.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="reel-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectReel(index, true)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`flex items-center gap-3 p-2.5 rounded-lg text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-amber ${
                    isActive
                      ? 'bg-walnut-brown border border-golden-amber/70 text-warm-cream shadow-md'
                      : 'bg-warm-cream/5 hover:bg-warm-cream/10 border border-warm-cream/10 text-warm-cream/90'
                  }`}
                >
                  <div className="relative w-14 h-20 rounded-md overflow-hidden shrink-0 bg-black">
                    <SafeImage
                      src={reel.poster}
                      alt={reel.alt}
                      className="w-full h-full object-cover object-top"
                      fallbackLabel={reel.label}
                    />
                    <span
                      className={`absolute inset-0 flex items-center justify-center transition-opacity ${
                        isActive ? 'bg-espresso/30' : 'bg-espresso/45'
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center ${
                          isActive
                            ? 'bg-golden-amber text-espresso'
                            : 'bg-warm-cream/90 text-espresso'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 translate-x-px fill-current" />
                      </span>
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-golden-amber">
                        {reel.label}
                      </span>
                      <span className="font-label text-label-sm text-warm-cream/70 tabular-nums shrink-0">
                        {reel.duration}
                      </span>
                    </div>
                    <span className="font-title text-title-md text-warm-cream truncate">
                      {reel.title}
                    </span>
                    <span className="font-body text-body-sm text-warm-cream/75 line-clamp-1">
                      {reel.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
