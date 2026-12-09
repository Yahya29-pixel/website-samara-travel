import React from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { HAJJ_PROGRAMS, buildHajjWhatsAppUrl } from '../data/travelData';
import { GeometricDivider } from './IslamicOrnament';

export function HajjSection() {
  return (
    <section
      id="paket-haji"
      className="py-20 lg:py-24 bg-[#123D32] text-[#F7F3E9] islamic-lattice-dark relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#DEC385] uppercase mb-2">
            Program Layanan Haji
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Perjalanan Haji dengan Persiapan Terbaik
          </h2>
          <GeometricDivider dark />
          <p className="mt-4 text-sm sm:text-base text-[#F7F3E9]/82 leading-relaxed">
            Persiapan ibadah Haji memerlukan perencanaan jangka panjang, kejelasan regulasi, serta
            pendampingan yang amanah. Informasi persyaratan, jadwal, dan estimasi biaya resmi kami
            sampaikan sesuai data resmi yang berlaku.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {HAJJ_PROGRAMS.map((program, idx) => (
            <article
              key={program.id}
              className="bg-[#0B2820]/85 border border-[#C6A45C]/25 rounded-xl p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="text-xs font-medium text-[#DEC385] tracking-wide">
                    {program.subtitle}
                  </span>
                  <span className="font-serif text-sm text-[#C6A45C] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-white mb-3">
                  {program.title}
                </h3>
                <p className="text-sm text-[#F7F3E9]/80 leading-relaxed mb-6">
                  {program.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {program.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F7F3E9]/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#C6A45C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="p-4 rounded-lg bg-white/[0.04] border border-white/10 mb-6">
                  <p className="text-xs text-[#DEC385] font-medium mb-1">
                    Jadwal, Persyaratan & Estimasi Biaya
                  </p>
                  <p className="text-xs text-[#F7F3E9]/75 leading-relaxed">
                    {program.officialDataNotice}
                  </p>
                </div>
              </div>

              <a
                href={buildHajjWhatsAppUrl(program.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-[#123D32] bg-[#C6A45C] hover:bg-[#DEC385] rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{program.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
