import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import {
  ABOUT_TABS,
  KETUA_SAMARA_INFO,
  LEGAL_PARTNER_INFO,
  NEM_TOUR_LOGO_URL,
  SAMARA_LOGO_URL,
  SK_PPIU_PDF_URL,
} from '../data/travelData';
import { GeometricDivider, SamaraBrandMark } from './IslamicOrnament';

export function AboutSection() {
  const [activeTabId, setActiveTabId] = useState(ABOUT_TABS[0].id);
  const [imageFailed, setImageFailed] = useState(false);
  const [samaraLogoFailed, setSamaraLogoFailed] = useState(false);
  const [partnerLogoFailed, setPartnerLogoFailed] = useState(false);
  const [ketuaPhotoFailed, setKetuaPhotoFailed] = useState(false);
  const [showPdfModal, setShowPdfModal] = useState(false);

  const currentTab = ABOUT_TABS.find((t) => t.id === activeTabId) ?? ABOUT_TABS[0];

  useEffect(() => {
    if (!showPdfModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPdfModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPdfModal]);

  return (
    <section id="tentang-kami" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Visual & Leadership Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative rounded-xl overflow-hidden border border-[#123D32]/12 bg-[#123D32] aspect-[2/3] lg:aspect-auto lg:flex-1 min-h-[420px]">
              {!imageFailed ? (
                <img
                  src="/assets/aistudio/23ca8316-7285-47df-b00d-e69d7ccaaa87_7e2da88c.png"
                  alt="Sepasang jamaah berihram menghadap Ka'bah dan Menara Abraj Al Bait saat senja — Teman Perjalanan Menuju Baitullah, Perjalanan Suci, Kenangan Abadi"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center islamic-lattice-dark">
                  <SamaraBrandMark className="w-12 h-12 mb-3" />
                  <p className="font-serif text-xl text-white">Samara Travel</p>
                </div>
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B2820]/90 via-[#0B2820]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs tracking-[0.18em] text-[#DEC385] uppercase mb-1">
                  Teman Perjalanan Menuju Baitullah
                </p>
                <p className="font-serif text-xl font-medium">
                  Perjalanan Suci, Kenangan Abadi.
                </p>
              </div>
            </div>

            {/* Ketua Samara Travel Card */}
            <figure className="rounded-xl border border-[#C6A45C]/45 bg-[#F7F3E9] p-4 sm:p-5 flex items-center gap-4 sm:gap-5">
              <div className="w-24 sm:w-28 aspect-[3/4] rounded-lg overflow-hidden bg-white border border-[#C6A45C]/50 shrink-0 shadow-sm">
                {!ketuaPhotoFailed ? (
                  <img
                    src={KETUA_SAMARA_INFO.photoUrl}
                    alt={`${KETUA_SAMARA_INFO.name} — ${KETUA_SAMARA_INFO.role}`}
                    referrerPolicy="no-referrer"
                    onError={() => setKetuaPhotoFailed(true)}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#123D32]">
                    <SamaraBrandMark className="w-8 h-8" />
                  </div>
                )}
              </div>

              <figcaption className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.15em] text-[#8C6D2E] uppercase">
                  Pimpinan Samara Travel
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#123D32] mt-0.5 leading-snug">
                  {KETUA_SAMARA_INFO.name}
                </h3>
                <p className="text-sm font-medium text-[#123D32]/85 mt-1">
                  {KETUA_SAMARA_INFO.role}
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D2E] uppercase mb-2">
                Tentang Samara Travel
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#123D32] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Mengenal Samara Travel
              </h2>
              <div className="w-20 my-4">
                <GeometricDivider />
              </div>

              <p className="text-base sm:text-lg text-[#123D32]/85 leading-relaxed mb-7">
                Samara Travel hadir untuk menjadi teman perjalanan ibadah Anda menuju Tanah Suci.
                Kami percaya bahwa perjalanan Haji dan Umroh bukan sekadar perjalanan menuju sebuah
                destinasi, tetapi perjalanan penuh makna yang membutuhkan persiapan, ketenangan, dan
                pelayanan terbaik.
              </p>

              {/* Interactive Company Profile Tabs */}
              <div
                className="flex flex-wrap gap-2 mb-6 border-b border-[#123D32]/12 pb-3"
                role="tablist"
                aria-label="Informasi perusahaan Samara Travel"
              >
                {ABOUT_TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] ${
                        isActive
                          ? 'bg-[#123D32] text-[#F7F3E9]'
                          : 'bg-[#F7F3E9] text-[#123D32]/80 hover:text-[#123D32]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="bg-[#F7F3E9]/65 rounded-xl border border-[#123D32]/10 p-6 sm:p-7"
              >
                <h3 className="font-serif text-xl font-semibold text-[#123D32] mb-3">
                  {currentTab.title}
                </h3>

                {currentTab.visionText && (
                  <div className="mb-5 p-4 sm:p-5 rounded-lg bg-white border border-[#C6A45C]/35">
                    <p className="text-xs font-semibold text-[#8C6D2E] uppercase tracking-wider mb-1.5">
                      Visi Samara Travel
                    </p>
                    <p className="font-serif text-base sm:text-lg text-[#123D32] leading-relaxed">
                      “{currentTab.visionText}”
                    </p>
                  </div>
                )}

                {currentTab.content.length > 0 && (
                  <div className="space-y-3">
                    {currentTab.content.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm sm:text-base text-[#123D32]/82 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {currentTab.numberedItems && currentTab.numberedItems.length > 0 && (
                  <div className="mt-5">
                    {currentTab.numberedTitle && (
                      <h4 className="text-xs font-semibold text-[#8C6D2E] uppercase tracking-wider mb-3">
                        {currentTab.numberedTitle}
                      </h4>
                    )}
                    <ol className="space-y-3">
                      {currentTab.numberedItems.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 bg-white rounded-lg border border-[#123D32]/10 p-3.5 sm:p-4"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#123D32] text-[#DEC385] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <div>
                            {item.title && (
                              <p className="font-serif text-base font-semibold text-[#123D32] mb-1">
                                {item.title}
                              </p>
                            )}
                            <p className="text-sm text-[#123D32]/82 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Detailed Official PPIU Legalities Table when Legalitas tab is active */}
                {activeTabId === 'legalitas' && (
                  <div className="mt-5 pt-5 border-t border-[#123D32]/12 space-y-4">
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-sm bg-white p-4 rounded-lg border border-[#123D32]/10">
                      <div>
                        <dt className="text-[#123D32]/60">Mitra Resmi Penyelenggara (PPIU)</dt>
                        <dd className="font-semibold text-[#123D32] mt-0.5">
                          {LEGAL_PARTNER_INFO.partnerBrand} — {LEGAL_PARTNER_INFO.companyName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#123D32]/60">Nomor Izin PPIU (OSS)</dt>
                        <dd className="font-semibold text-[#123D32] mt-0.5 tabular-nums">
                          {LEGAL_PARTNER_INFO.permitNumber}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#123D32]/60">Nomor Induk Berusaha (NIB)</dt>
                        <dd className="font-semibold text-[#123D32] mt-0.5 tabular-nums">
                          {LEGAL_PARTNER_INFO.nib}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#123D32]/60">Tanggal Terbit & Nomor PIN</dt>
                        <dd className="font-semibold text-[#123D32] mt-0.5 tabular-nums">
                          {LEGAL_PARTNER_INFO.issuedDate} · PIN {LEGAL_PARTNER_INFO.pinNumber}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[#123D32]/60">Riwayat Izin Sebelumnya</dt>
                        <dd className="font-medium text-[#123D32] mt-0.5">
                          {LEGAL_PARTNER_INFO.previousPermit}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[#123D32]/60">Status Verifikasi</dt>
                        <dd className="font-medium text-[#123D32] mt-0.5">
                          {LEGAL_PARTNER_INFO.verificationStatus}
                        </dd>
                      </div>
                    </dl>
                  </div>
                )}

                {currentTab.statusNote && (
                  <p className="mt-5 pt-4 border-t border-[#123D32]/10 text-xs font-medium text-[#8C6D2E]">
                    {currentTab.statusNote}
                  </p>
                )}
              </div>
            </div>

            {/* Always-Visible Official Partner & SK Izin PPIU Card */}
            <div className="rounded-xl border border-[#C6A45C]/40 bg-[#F7F3E9] p-5 sm:p-6 flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-2.5 shrink-0">
                  {!samaraLogoFailed ? (
                    <img
                      src={SAMARA_LOGO_URL}
                      alt="Logo Samara Tour & Travel"
                      referrerPolicy="no-referrer"
                      onError={() => setSamaraLogoFailed(true)}
                      className="w-16 h-16 rounded-lg object-contain bg-white p-1 border border-[#123D32]/15 shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-[#123D32] border border-[#C6A45C]/40 flex items-center justify-center shrink-0">
                      <SamaraBrandMark className="w-8 h-8" />
                    </div>
                  )}

                  <span className="text-xs font-semibold text-[#8C6D2E]" aria-hidden="true">
                    ×
                  </span>

                  {!partnerLogoFailed ? (
                    <img
                      src={NEM_TOUR_LOGO_URL}
                      alt="Logo NEM Tour PT. Nurani El Misbah"
                      referrerPolicy="no-referrer"
                      onError={() => setPartnerLogoFailed(true)}
                      className="w-16 h-16 rounded-lg object-contain bg-white p-1.5 border border-[#123D32]/15 shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg bg-white border border-[#123D32]/15 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-7 h-7 text-[#123D32]" />
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#8C6D2E] uppercase tracking-wider">
                    Partner Resmi & Izin Legalitas PPIU
                  </p>
                  <p className="font-serif text-lg font-semibold text-[#123D32] mt-0.5">
                    Samara Travel adalah Partner Resmi dari NEM Tour
                  </p>
                  <p className="text-xs sm:text-sm text-[#123D32]/78 mt-1 tabular-nums">
                    {LEGAL_PARTNER_INFO.companyName} · Izin PPIU: {LEGAL_PARTNER_INFO.permitNumber}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowPdfModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F7F3E9] bg-[#123D32] hover:bg-[#0B2820] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
                >
                  <FileText className="w-4 h-4 text-[#C6A45C]" />
                  <span>Lihat SK Izin PPIU (PDF)</span>
                </button>

                <a
                  href={SK_PPIU_PDF_URL}
                  download="SK_IZIN_PPIU_NEM_TOUR_2025.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#123D32] bg-white border border-[#123D32]/20 hover:border-[#123D32] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SK Izin PPIU PDF Modal Viewer */}
      {showPdfModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081F19]/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-legalitas-title"
          onClick={() => setShowPdfModal(false)}
        >
          <div
            className="bg-white rounded-xl max-w-4xl w-full h-[88vh] flex flex-col overflow-hidden border border-[#C6A45C]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#123D32] text-white flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#DEC385] font-medium">
                  Dokumen Legalitas Resmi · {LEGAL_PARTNER_INFO.partnerBrand}
                </p>
                <h3 id="pdf-legalitas-title" className="font-serif text-lg sm:text-xl font-semibold">
                  SK Izin PPIU {LEGAL_PARTNER_INFO.companyName} ({LEGAL_PARTNER_INFO.permitNumber})
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={SK_PPIU_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#123D32] bg-[#C6A45C] hover:bg-[#DEC385] rounded-md transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Buka di Tab Baru</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfModal(false)}
                  aria-label="Tutup pratinjau SK Izin PPIU"
                  className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#F7F3E9]">
              <iframe
                src={SK_PPIU_PDF_URL}
                title="SK Izin PPIU PT. Nurani El Misbah Tour & Travel"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
