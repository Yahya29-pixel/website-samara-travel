import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, User } from 'lucide-react';
import { TESTIMONIAL_SLOTS } from '../data/travelData';
import { GeometricDivider } from './IslamicOrnament';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIAL_SLOTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIAL_SLOTS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIAL_SLOTS[activeIndex];

  return (
    <section id="testimoni" className="py-20 lg:py-24 bg-[#F7F3E9] islamic-lattice-subtle">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D2E] uppercase mb-2">
            Ruang Apresiasi & Pengalaman Jamaah
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#123D32] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Cerita Perjalanan Para Jamaah
          </h2>
          <GeometricDivider />
          <p className="mt-4 text-sm sm:text-base text-[#123D32]/75 leading-relaxed">
            Bagian ini disiapkan khusus untuk mendokumentasikan kisah nyata serta kesan para jamaah
            Samara Travel setelah menunaikan ibadah di Tanah Suci.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="bg-white rounded-xl border border-[#123D32]/12 p-7 sm:p-10">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="text-xs font-medium text-[#8C6D2E]">
              <span>{current.slotLabel}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="text-[#123D32]/65">{current.programTag}</span>
            </div>
            <Quote className="w-7 h-7 text-[#C6A45C]/55 shrink-0" aria-hidden="true" />
          </div>

          <blockquote className="font-serif text-xl sm:text-2xl text-[#123D32] leading-relaxed mb-8">
            “{current.quote}”
          </blockquote>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-[#123D32]/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F7F3E9] border border-[#C6A45C]/40 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-[#123D32]/65" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#123D32]">{current.jamaahName}</p>
                <p className="text-xs text-[#123D32]/65 mt-0.5">{current.originNote}</p>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Testimoni sebelumnya"
                className="w-10 h-10 rounded-md border border-[#123D32]/20 hover:border-[#123D32] text-[#123D32] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 px-2" aria-label="Indikator slide testimoni">
                {TESTIMONIAL_SLOTS.map((slot, idx) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Tampilkan ${slot.slotLabel}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-6 bg-[#123D32]'
                        : 'w-2 bg-[#123D32]/25 hover:bg-[#123D32]/45'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Testimoni berikutnya"
                className="w-10 h-10 rounded-md border border-[#123D32]/20 hover:border-[#123D32] text-[#123D32] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
