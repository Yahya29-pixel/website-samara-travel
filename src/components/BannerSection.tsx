import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_BANNERS } from '../data/travelData';
import { SamaraBrandMark } from './IslamicOrnament';

const AUTO_SWIPE_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 40;

export function BannerSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const dragStartXRef = useRef<number | null>(null);

  const totalSlides = HERO_BANNERS.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTO_SWIPE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    dragStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = dragStartXRef.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    dragStartXRef.current = null;
    setIsPaused(false);

    if (startX === null || endX === null) return;
    const deltaX = startX - endX;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      if (deltaX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    dragStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const startX = dragStartXRef.current;
    dragStartXRef.current = null;
    if (startX === null) return;
    const deltaX = startX - e.clientX;
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      if (deltaX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  return (
    <section
      id="banner-samara"
      aria-label="Banner Resmi Samara Travel"
      className="py-10 sm:py-14 bg-white border-b border-[#123D32]/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Banner utama Samara Travel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative w-full aspect-video overflow-hidden rounded-xl border border-[#C6A45C]/45 bg-[#081F19] shadow-xl select-none touch-pan-y"
        >
          {/* Sliding Horizontal Track */}
          <div
            className="flex w-full h-full transition-transform duration-700 ease-out will-change-transform"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {HERO_BANNERS.map((banner, idx) => {
              const isFailed = Boolean(failedSlides[banner.id]);
              return (
                <div
                  key={banner.id}
                  aria-hidden={activeIndex !== idx}
                  className="w-full h-full shrink-0 relative bg-[#081F19]"
                >
                  {!isFailed ? (
                    <img
                      src={banner.imageUrl}
                      alt={banner.alt}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() =>
                        setFailedSlides((prev) => ({ ...prev, [banner.id]: true }))
                      }
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center islamic-lattice-dark">
                      <SamaraBrandMark className="w-12 h-12 mb-3" />
                      <p className="font-serif text-xl sm:text-2xl text-white">Samara Travel</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Left / Right Swipe Controls */}
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Banner sebelumnya"
            className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#081F19]/65 hover:bg-[#123D32] text-white border border-[#C6A45C]/50 backdrop-blur-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Banner berikutnya"
            className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#081F19]/65 hover:bg-[#123D32] text-white border border-[#C6A45C]/50 backdrop-blur-sm flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Slide Indicator Dots */}
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#081F19]/65 backdrop-blur-sm border border-[#C6A45C]/30"
            aria-label="Pilih slide banner"
          >
            {HERO_BANNERS.map((banner, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={banner.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Tampilkan banner ${idx + 1}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive ? 'w-7 bg-[#C6A45C]' : 'w-2 bg-white/50 hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
