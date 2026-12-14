import React, { useEffect, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  Expand,
  Info,
  MessageCircle,
  Plane,
  Tag,
  UserCheck,
  X,
} from 'lucide-react';
import {
  UMRAH_CATEGORIES,
  UMRAH_PACKAGES,
  UmrahCategory,
  UmrahPackage,
  buildPackageWhatsAppUrl,
} from '../data/travelData';
import { GeometricDivider, SamaraBrandMark } from './IslamicOrnament';

function PackageImage({
  pkg,
  onOpenPoster,
}: {
  pkg: UmrahPackage;
  onOpenPoster?: (pkg: UmrahPackage) => void;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#123D32] to-[#0B2820] flex flex-col items-center justify-center p-6 text-center">
        <SamaraBrandMark className="w-9 h-9 mb-2" />
        <p className="font-serif text-base text-[#F7F3E9]">{pkg.name}</p>
      </div>
    );
  }

  if (pkg.posterUrl) {
    return (
      <div className="relative w-full h-full bg-[#0E3128]">
        <img
          src={pkg.imageUrl}
          alt={pkg.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          onClick={onOpenPoster ? () => onOpenPoster(pkg) : undefined}
          className={`w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] ${
            onOpenPoster ? 'cursor-pointer' : ''
          }`}
          loading="lazy"
        />
        {onOpenPoster && (
          <button
            type="button"
            onClick={() => onOpenPoster(pkg)}
            aria-label={`Perbesar poster ${pkg.name}`}
            className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-white bg-[#0B2820]/80 hover:bg-[#C6A45C] hover:text-[#123D32] border border-[#C6A45C]/45 rounded-md backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Expand className="w-3 h-3" />
            <span>Lihat Poster</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <img
      src={pkg.imageUrl}
      alt={pkg.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      loading="lazy"
    />
  );
}

export function UmrahPackagesSection() {
  const [selectedCategory, setSelectedCategory] = useState<UmrahCategory>('Semua');
  const [activePackage, setActivePackage] = useState<UmrahPackage | null>(null);
  const [posterPreviewPkg, setPosterPreviewPkg] = useState<UmrahPackage | null>(null);

  const filteredPackages =
    selectedCategory === 'Semua'
      ? UMRAH_PACKAGES
      : UMRAH_PACKAGES.filter((pkg) => pkg.category === selectedCategory);

  useEffect(() => {
    if (!activePackage && !posterPreviewPkg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (posterPreviewPkg) {
          setPosterPreviewPkg(null);
        } else {
          setActivePackage(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePackage, posterPreviewPkg]);

  return (
    <section id="paket-umroh" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D2E] uppercase mb-2">
            Katalog Program Perjalanan
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#123D32] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Temukan Perjalanan Umroh Impian Anda
          </h2>
          <GeometricDivider />
          <p className="mt-4 text-sm sm:text-base text-[#123D32]/75 leading-relaxed">
            Pilih kategori perjalanan sesuai rencana ibadah Anda. Informasi jadwal, maskapai,
            akomodasi hotel, dan biaya resmi disampaikan secara akurat melalui konsultasi.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter kategori paket Umroh"
        >
          {UMRAH_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] ${
                  isActive
                    ? 'bg-[#123D32] text-[#F7F3E9]'
                    : 'bg-[#F7F3E9] text-[#123D32]/80 hover:text-[#123D32] hover:bg-[#EFE8D6]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="group bg-[#F7F3E9]/55 rounded-xl border border-[#123D32]/12 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-video w-full overflow-hidden relative bg-[#123D32]">
                  <PackageImage pkg={pkg} onOpenPoster={setPosterPreviewPkg} />
                  {!pkg.posterUrl && (
                    <div
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B2820]/75 to-transparent"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#8C6D2E] font-medium mb-2">
                    <span>{pkg.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.availabilityStatus}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#123D32] mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-[#123D32]/75 leading-relaxed mb-5">{pkg.summary}</p>

                  {/* Structured Package Spec List */}
                  <dl className="space-y-2.5 pt-4 border-t border-[#123D32]/10 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <dt className="inline-flex items-center gap-2 text-[#123D32]/65 shrink-0">
                        <Calendar className="w-4 h-4 text-[#C6A45C]" />
                        <span>Durasi</span>
                      </dt>
                      <dd className="text-right font-medium text-[#123D32]">{pkg.duration}</dd>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <dt className="inline-flex items-center gap-2 text-[#123D32]/65 shrink-0">
                        <Plane className="w-4 h-4 text-[#C6A45C]" />
                        <span>Maskapai</span>
                      </dt>
                      <dd className="text-right font-medium text-[#123D32]">{pkg.airline}</dd>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <dt className="inline-flex items-center gap-2 text-[#123D32]/65 shrink-0">
                        <Building2 className="w-4 h-4 text-[#C6A45C]" />
                        <span>Hotel</span>
                      </dt>
                      <dd className="text-right font-medium text-[#123D32]">{pkg.hotel}</dd>
                    </div>

                    {pkg.mentorName && (
                      <div className="flex items-start justify-between gap-3">
                        <dt className="inline-flex items-center gap-2 text-[#123D32]/65 shrink-0">
                          <UserCheck className="w-4 h-4 text-[#C6A45C]" />
                          <span>Pembimbing</span>
                        </dt>
                        <dd className="text-right font-medium text-[#123D32]">{pkg.mentorName}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-5 pt-4 border-t border-[#123D32]/10">
                    <p className="text-xs font-semibold text-[#123D32]/70 uppercase tracking-wider mb-2.5">
                      Fasilitas Utama
                    </p>
                    <ul className="space-y-1.5">
                      {pkg.mainFacilities.map((facility, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#123D32]/82"
                        >
                          <Check className="w-4 h-4 text-[#C6A45C] shrink-0 mt-0.5" />
                          <span>{facility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <div className="mb-4 pb-4 border-b border-[#123D32]/10">
                  <p className="text-xs text-[#123D32]/65">Harga Mulai Dari</p>
                  <p className="font-serif text-lg font-semibold text-[#123D32] mt-0.5 tabular-nums">
                    {pkg.startingPrice}
                  </p>
                  {pkg.promoHighlight && (
                    <p className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[#8C6D2E]">
                      <Tag className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{pkg.promoHighlight}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setActivePackage(pkg)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-medium text-[#123D32] bg-white border border-[#123D32]/20 hover:border-[#123D32] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
                  >
                    <Info className="w-4 h-4" />
                    <span>Detail Paket</span>
                  </button>

                  <a
                    href={buildPackageWhatsAppUrl(pkg.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs sm:text-sm font-semibold text-[#F7F3E9] bg-[#123D32] hover:bg-[#0B2820] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A45C]" />
                    <span>Tanya via WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Package Detail Modal */}
      {activePackage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081F19]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-package-title"
          onClick={() => setActivePackage(null)}
        >
          <div
            className={`bg-white rounded-xl w-full max-h-[92vh] overflow-y-auto border border-[#C6A45C]/30 shadow-2xl ${
              activePackage.posterUrl ? 'max-w-4xl' : 'max-w-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {activePackage.posterUrl ? (
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Poster Column */}
                <div className="lg:col-span-5 bg-[#0E3128] p-4 sm:p-6 flex flex-col items-center justify-center relative">
                  <img
                    src={activePackage.posterUrl}
                    alt={activePackage.posterAlt ?? activePackage.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[540px] object-contain rounded-lg border border-[#C6A45C]/30"
                  />
                  <button
                    type="button"
                    onClick={() => setPosterPreviewPkg(activePackage)}
                    className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#DEC385] hover:text-white border border-[#C6A45C]/40 rounded-md transition-colors"
                  >
                    <Expand className="w-3.5 h-3.5" />
                    <span>Perbesar Poster</span>
                  </button>
                </div>

                {/* Details Column */}
                <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 relative">
                  <button
                    type="button"
                    onClick={() => setActivePackage(null)}
                    aria-label="Tutup detail paket"
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F7F3E9] hover:bg-[#EFE8D6] text-[#123D32] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="pr-10">
                    <p className="text-xs font-medium text-[#8C6D2E] mb-1">
                      {activePackage.category} · {activePackage.availabilityStatus}
                    </p>
                    <h3
                      id="modal-package-title"
                      className="font-serif text-2xl sm:text-3xl font-semibold text-[#123D32]"
                    >
                      {activePackage.name}
                    </h3>
                    {activePackage.subtitle && (
                      <p className="text-sm font-medium text-[#8C6D2E] mt-1">
                        {activePackage.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm text-[#123D32]/85 leading-relaxed">
                    {activePackage.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-[#F7F3E9] p-4 rounded-lg border border-[#123D32]/10">
                    <div>
                      <p className="text-xs text-[#123D32]/65">Keberangkatan & Durasi</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                        {activePackage.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#123D32]/65">Maskapai</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                        {activePackage.airline}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#123D32]/65">Hotel Makkah</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                        {activePackage.hotelMakkah ?? activePackage.hotel}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#123D32]/65">Hotel Madinah</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                        {activePackage.hotelMadinah ?? activePackage.hotel}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#123D32]/65">Harga Paket Umrah</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5 tabular-nums">
                        {activePackage.startingPrice}
                      </p>
                    </div>
                    {activePackage.mentorName && (
                      <div>
                        <p className="text-xs text-[#123D32]/65">Pembimbing Umrah</p>
                        <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                          {activePackage.mentorName}
                        </p>
                        {activePackage.mentorRole && (
                          <p className="text-xs text-[#123D32]/70">{activePackage.mentorRole}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {activePackage.promoHighlight && (
                    <div className="p-3.5 rounded-lg bg-[#C6A45C]/15 border border-[#C6A45C]/40">
                      <p className="text-xs sm:text-sm font-semibold text-[#123D32]">
                        {activePackage.promoHighlight}
                      </p>
                    </div>
                  )}

                  <div>
                    <h4 className="font-serif text-lg font-semibold text-[#123D32] mb-2.5">
                      Keunggulan & Informasi Program
                    </h4>
                    <ul className="space-y-2">
                      {activePackage.mainFacilities.map((facility, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#123D32]/85"
                        >
                          <Check className="w-4 h-4 text-[#C6A45C] shrink-0 mt-0.5" />
                          <span>{facility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-lg bg-[#123D32]/[0.04] border border-[#123D32]/12">
                    <p className="text-xs font-semibold text-[#8C6D2E] mb-1">
                      Informasi & Pendaftaran
                    </p>
                    <p className="text-xs sm:text-sm text-[#123D32]/80 leading-relaxed">
                      {activePackage.guidanceNote}
                      {activePackage.posterContact &&
                        ` Kontak pendaftaran pada brosur: ${activePackage.posterContact}.`}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                      href={buildPackageWhatsAppUrl(activePackage.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#123D32] bg-[#C6A45C] hover:bg-[#DEC385] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Daftar / Tanya via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setActivePackage(null)}
                      className="px-5 py-3 text-sm font-medium text-[#123D32] bg-[#F7F3E9] hover:bg-[#EFE8D6] rounded-md transition-colors"
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="relative h-56 sm:h-64 bg-[#123D32]">
                  <img
                    src={activePackage.imageUrl}
                    alt={activePackage.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081F19]/85 via-[#081F19]/30 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setActivePackage(null)}
                    aria-label="Tutup detail paket"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-6 right-6 text-white">
                    <p className="text-xs font-medium text-[#DEC385] mb-1">
                      {activePackage.category} · {activePackage.availabilityStatus}
                    </p>
                    <h3
                      id="modal-package-title"
                      className="font-serif text-2xl sm:text-3xl font-semibold"
                    >
                      {activePackage.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <p className="text-sm sm:text-base text-[#123D32]/85 leading-relaxed">
                    {activePackage.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F7F3E9] p-5 rounded-lg border border-[#123D32]/10">
                    <div>
                      <p className="text-xs text-[#123D32]/65">Durasi Perjalanan</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                        {activePackage.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#123D32]/65">Maskapai</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                        {activePackage.airline}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#123D32]/65">Akomodasi Hotel</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                        {activePackage.hotel}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#123D32]/65">Harga Mulai Dari</p>
                      <p className="text-sm font-semibold text-[#123D32] mt-0.5">
                        {activePackage.startingPrice}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-serif text-lg font-semibold text-[#123D32] mb-3">
                      Cakupan Pendampingan & Fasilitas
                    </h4>
                    <ul className="space-y-2">
                      {activePackage.mainFacilities.map((facility, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#123D32]/85"
                        >
                          <Check className="w-4 h-4 text-[#C6A45C] shrink-0 mt-0.5" />
                          <span>{facility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-lg bg-[#123D32]/[0.04] border border-[#123D32]/12">
                    <p className="text-xs font-semibold text-[#8C6D2E] mb-1">
                      Catatan Informasi Resmi
                    </p>
                    <p className="text-xs sm:text-sm text-[#123D32]/80 leading-relaxed">
                      {activePackage.guidanceNote}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={buildPackageWhatsAppUrl(activePackage.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#123D32] bg-[#C6A45C] hover:bg-[#DEC385] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Tanya Paket {activePackage.name} via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setActivePackage(null)}
                      className="px-5 py-3 text-sm font-medium text-[#123D32] bg-[#F7F3E9] hover:bg-[#EFE8D6] rounded-md transition-colors"
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Full Poster Lightbox */}
      {posterPreviewPkg?.posterUrl && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#081F19]/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Poster ${posterPreviewPkg.name}`}
          onClick={() => setPosterPreviewPkg(null)}
        >
          <div
            className="relative max-w-2xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPosterPreviewPkg(null)}
              aria-label="Tutup tampilan poster"
              className="self-end mb-3 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={posterPreviewPkg.posterUrl}
              alt={posterPreviewPkg.posterAlt ?? posterPreviewPkg.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto rounded-lg border border-[#C6A45C]/40 shadow-2xl object-contain bg-[#0E3128]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
