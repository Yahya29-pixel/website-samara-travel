import React, { useState } from 'react';
import { ExternalLink, FileText, Instagram, MapPin, MessageCircle } from 'lucide-react';
import {
  LEGAL_PARTNER_INFO,
  NEM_TOUR_LOGO_URL,
  OFFICE_ADDRESS,
  SAMARA_LOGO_URL,
  SK_PPIU_PDF_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/travelData';
import { SamaraBrandMark } from './IslamicOrnament';

const FOOTER_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Paket Umroh', href: '#paket-umroh' },
  { label: 'Paket Haji', href: '#paket-haji' },
  { label: 'Destinasi', href: '#destinasi' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'FAQ', href: '#faq' },
];

export function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);
  const [partnerLogoFailed, setPartnerLogoFailed] = useState(false);

  return (
    <footer className="bg-[#0B2820] text-[#F7F3E9] border-t border-[#C6A45C]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-3.5">
              {!logoFailed ? (
                <img
                  src={SAMARA_LOGO_URL}
                  alt="Logo Samara Tour & Travel"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="w-14 h-14 rounded-lg object-cover bg-white p-1 border border-[#C6A45C]/50 shrink-0"
                />
              ) : (
                <SamaraBrandMark className="w-9 h-9 shrink-0" />
              )}
              <div>
                <p className="font-serif text-xl font-semibold tracking-wider text-white">
                  SAMARA TRAVEL
                </p>
                <p className="text-xs text-[#DEC385]">Teman Perjalanan Menuju Baitullah</p>
              </div>
            </div>
            <p className="text-sm text-[#F7F3E9]/75 leading-relaxed max-w-sm">
              Representasi digital resmi Samara Travel untuk layanan informasi dan konsultasi
              perjalanan ibadah Haji dan Umroh yang amanah dan terencana.
            </p>

            {/* Partner Badge */}
            <div className="pt-2 flex items-center gap-3">
              {!partnerLogoFailed && (
                <img
                  src={NEM_TOUR_LOGO_URL}
                  alt="Logo NEM Tour"
                  referrerPolicy="no-referrer"
                  onError={() => setPartnerLogoFailed(true)}
                  className="w-10 h-10 rounded-md object-contain bg-white p-1 border border-[#C6A45C]/40 shrink-0"
                />
              )}
              <div className="text-xs text-[#F7F3E9]/80 leading-snug">
                <p className="font-semibold text-[#DEC385]">Partner Resmi dari NEM Tour</p>
                <p>{LEGAL_PARTNER_INFO.companyName}</p>
              </div>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white mb-4">Navigasi</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#F7F3E9]/78">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#DEC385] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Official Slots */}
          <div className="lg:col-span-5 space-y-3.5">
            <h3 className="font-serif text-base font-semibold text-white mb-4">
              Kontak & Informasi Resmi
            </h3>

            <div className="flex items-start gap-3 text-sm">
              <MessageCircle className="w-4 h-4 text-[#C6A45C] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[#F7F3E9]/60">WhatsApp Resmi</p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:text-[#DEC385] transition-colors tabular-nums"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Instagram className="w-4 h-4 text-[#C6A45C] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[#F7F3E9]/60">Instagram</p>
                <p className="text-[#F7F3E9]/85">
                  Akun Instagram resmi akan ditautkan segera setelah tersedia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-[#C6A45C] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[#F7F3E9]/60">Kantor Samara Travel</p>
                <p className="text-[#F7F3E9]/90 leading-relaxed">{OFFICE_ADDRESS}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <FileText className="w-4 h-4 text-[#C6A45C] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-[#F7F3E9]/60">Informasi Legalitas (Partner Resmi NEM Tour)</p>
                <p className="text-[#F7F3E9]/90 leading-relaxed tabular-nums">
                  Izin PPIU: {LEGAL_PARTNER_INFO.permitNumber} · NIB: {LEGAL_PARTNER_INFO.nib} (
                  {LEGAL_PARTNER_INFO.companyName})
                </p>
                <a
                  href={SK_PPIU_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#DEC385] hover:text-white transition-colors"
                >
                  <span>Lihat Dokumen SK Izin PPIU (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F3E9]/65">
          <p>© 2026 Samara Travel. All Rights Reserved.</p>
          <p>Perjalanan Suci, Kenangan Abadi.</p>
        </div>
      </div>
    </footer>
  );
}
