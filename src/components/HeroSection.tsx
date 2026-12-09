import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { GENERATED_IMAGES, buildWhatsAppUrl } from '../data/travelData';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="beranda"
      className="relative min-h-[580px] lg:min-h-[680px] flex items-center bg-[#0B2820] overflow-hidden"
    >
      {/* Background Photography with Fallback */}
      {!imageFailed ? (
        <img
          src={GENERATED_IMAGES.heroMasjidilHaram}
          alt="Masjidil Haram dan Ka'bah Al-Musyarrafah di Makkah saat senja"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#123D32] via-[#0D2E25] to-[#081D17] islamic-lattice-dark" />
      )}

      {/* Measured Dark Scrim for High-Contrast Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#081F19]/92 via-[#0D2E25]/76 to-[#081F19]/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#081F19]/80 via-transparent to-[#081F19]/35"
        aria-hidden="true"
      />

      {/* Minimal Islamic Corner Ornament */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C6A45C]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#DEC385] mb-4">
            Your Journey, Our Commitment · Teman Perjalanan Menuju Baitullah
          </p>

          <h1
            className="font-serif font-semibold text-white leading-[1.12] tracking-tight"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', textWrap: 'balance' }}
          >
            Wujudkan Niat Suci Menuju Baitullah
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#F7F3E9]/90 leading-relaxed max-w-xl">
            Perjalanan ibadah Haji dan Umroh yang direncanakan dengan penuh perhatian, pelayanan
            profesional, dan pendampingan untuk memberikan ketenangan dalam setiap langkah.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#paket-umroh"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#123D32] bg-[#C6A45C] hover:bg-[#DEC385] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Lihat Paket Perjalanan</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F7F3E9] bg-white/10 hover:bg-white/18 border border-[#C6A45C]/50 rounded-md backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
            >
              <MessageCircle className="w-4 h-4 text-[#DEC385]" />
              <span>Konsultasi via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
