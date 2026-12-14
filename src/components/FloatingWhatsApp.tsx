import React, { useEffect, useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { WHATSAPP_CONTACTS, buildWhatsAppUrl } from '../data/travelData';

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Pilih kontak WhatsApp Samara Travel"
          className="w-72 sm:w-80 bg-white rounded-xl border border-[#C6A45C]/50 shadow-2xl overflow-hidden text-[#123D32]"
        >
          <div className="px-4 py-3 bg-[#123D32] text-white flex items-center justify-between gap-2">
            <div>
              <p className="font-serif text-sm font-semibold">Konsultasi WhatsApp</p>
              <p className="text-[11px] text-[#DEC385]">Pilih pusat atau mitra wilayah Anda</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup daftar kontak WhatsApp"
              className="w-7 h-7 rounded-md hover:bg-white/10 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-2.5 space-y-1.5 max-h-80 overflow-y-auto">
            {WHATSAPP_CONTACTS.map((contact) => (
              <a
                key={contact.id}
                href={buildWhatsAppUrl(
                  `Assalamu'alaikum Samara Travel (${contact.region}). Saya ingin mendapatkan informasi perjalanan Haji dan Umroh. Terima kasih.`,
                  contact.waNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border transition-colors ${
                  contact.isPrimary
                    ? 'bg-[#F7F3E9] border-[#C6A45C]/60 hover:bg-[#EFE8D6]'
                    : 'bg-white border-[#123D32]/10 hover:bg-[#F7F3E9]/70'
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-[#8C6D2E]">{contact.region}</p>
                  <p className="text-sm font-semibold text-[#123D32] tabular-nums">
                    {contact.display}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#123D32]/60 shrink-0" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Buka kontak WhatsApp Samara Travel"
        className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#123D32] hover:bg-[#0B2820] text-[#F7F3E9] border border-[#C6A45C] shadow-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
      >
        {open ? (
          <X className="w-5 h-5 text-[#C6A45C] shrink-0" />
        ) : (
          <MessageCircle className="w-5 h-5 text-[#C6A45C] shrink-0" />
        )}
        <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
          WhatsApp Konsultasi
        </span>
      </button>
    </div>
  );
}
