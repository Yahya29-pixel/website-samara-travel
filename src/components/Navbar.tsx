import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SamaraBrandMark } from './IslamicOrnament';
import { SAMARA_LOGO_URL, buildWhatsAppUrl } from '../data/travelData';

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Paket Umroh', href: '#paket-umroh' },
  { label: 'Paket Haji', href: '#paket-haji' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#123D32]/95 backdrop-blur-md border-b border-[#C6A45C]/25 shadow-sm'
          : 'bg-[#123D32] border-b border-[#C6A45C]/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <a
          href="#beranda"
          className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] rounded"
        >
          {!logoFailed ? (
            <img
              src={SAMARA_LOGO_URL}
              alt="Logo Samara Travel"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="w-9 h-9 rounded-md object-cover bg-white p-0.5 border border-[#C6A45C]/50 shrink-0"
            />
          ) : (
            <SamaraBrandMark className="w-7 h-7 shrink-0" />
          )}
          <span className="font-serif text-lg lg:text-xl font-semibold tracking-wider text-white whitespace-nowrap shrink-0">
            SAMARA TRAVEL
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#F7F3E9]/88 hover:text-[#DEC385] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#C6A45C] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs lg:text-sm font-semibold text-[#123D32] bg-[#C6A45C] hover:bg-[#DEC385] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Konsultasi Gratis
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F7F3E9] hover:text-[#C6A45C] hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E3128] border-t border-[#C6A45C]/20 px-4 py-4">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3 py-2.5 text-sm font-medium text-[#F7F3E9] hover:text-[#DEC385] hover:bg-white/5 rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-[#123D32] bg-[#C6A45C] hover:bg-[#DEC385] rounded-md transition-colors"
              >
                Konsultasi Gratis via WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
