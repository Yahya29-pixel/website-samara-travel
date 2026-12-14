import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ExternalLink, MessageCircle, Send } from 'lucide-react';
import {
  FAQ_ITEMS,
  WHATSAPP_CONTACTS,
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from '../data/travelData';
import { GeometricDivider } from './IslamicOrnament';

export function FaqAndConsultationSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Consultation form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState('Umroh Reguler');
  const [targetWaNumber, setTargetWaNumber] = useState(WHATSAPP_NUMBER);
  const [plannedMonth, setPlannedMonth] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedTargetLabel, setSubmittedTargetLabel] = useState<string>('');

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setFormError('Mohon masukkan nama lengkap Anda.');
      return;
    }

    if (!/^[0-9+\-\s]{8,18}$/.test(trimmedPhone)) {
      setFormError('Mohon masukkan nomor WhatsApp atau telepon yang valid.');
      return;
    }

    const selectedContact =
      WHATSAPP_CONTACTS.find((c) => c.waNumber === targetWaNumber) ?? WHATSAPP_CONTACTS[0];

    const messageLines = [
      `Assalamu'alaikum Samara Travel (${selectedContact.region}).`,
      `Saya ingin berkonsultasi mengenai perjalanan ibadah:`,
      `- Nama: ${trimmedName}`,
      `- No. WhatsApp: ${trimmedPhone}`,
      `- Program Diminati: ${program}`,
      plannedMonth.trim() ? `- Rencana Waktu: ${plannedMonth.trim()}` : null,
      notes.trim() ? `- Catatan: ${notes.trim()}` : null,
      `Mohon informasi lebih lanjut. Terima kasih.`,
    ].filter(Boolean);

    const waUrl = buildWhatsAppUrl(messageLines.join('\n'), selectedContact.waNumber);
    setSubmittedTargetLabel(`${selectedContact.region} (${selectedContact.display})`);
    setSubmittedUrl(waUrl);
  };

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-24 bg-[#F7F3E9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D2E] uppercase mb-2">
              Pertanyaan yang Sering Diajukan
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#123D32] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Informasi Seputar Pendaftaran & Konsultasi
            </h2>
            <GeometricDivider />
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-[#123D32]/12 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleFaq(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F7F3E9]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
                  >
                    <span className="font-serif text-lg font-semibold text-[#123D32]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C6A45C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#123D32]/80 leading-relaxed border-t border-[#123D32]/8"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action & Consultation Form Section */}
      <section
        id="kontak"
        className="py-20 lg:py-24 bg-[#123D32] text-[#F7F3E9] islamic-lattice-dark relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* CTA & Regional WhatsApp Directory Column */}
            <div className="lg:col-span-6 space-y-7">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#DEC385] uppercase mb-3">
                  Konsultasi Perjalanan Ibadah
                </p>
                <h2
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Perjalanan Menuju Baitullah Dimulai dari Satu Niat.
                </h2>
                <p className="mt-5 text-base sm:text-lg text-[#F7F3E9]/85 leading-relaxed max-w-xl">
                  Konsultasikan rencana perjalanan ibadah Anda bersama tim Samara Travel atau
                  hubungi langsung mitra wilayah terdekat Anda di Jabodetabek.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-semibold text-[#123D32] bg-[#C6A45C] hover:bg-[#DEC385] rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Konsultasi Sekarang (08131369767)</span>
                  </a>
                </div>
              </div>

              {/* Regional Partner WhatsApp Directory */}
              <div className="bg-[#0B2820]/85 border border-[#C6A45C]/30 rounded-xl p-5 sm:p-6">
                <h3 className="font-serif text-lg font-semibold text-white mb-1">
                  Kontak WhatsApp Resmi & Mitra Wilayah
                </h3>
                <p className="text-xs text-[#F7F3E9]/72 mb-4">
                  Pilih nomor layanan utama atau mitra terdekat untuk terhubung langsung via
                  WhatsApp.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {WHATSAPP_CONTACTS.map((contact) => (
                    <a
                      key={contact.id}
                      href={buildWhatsAppUrl(
                        `Assalamu'alaikum Samara Travel (${contact.region}). Saya ingin berkonsultasi mengenai perjalanan ibadah Haji dan Umroh. Terima kasih.`,
                        contact.waNumber
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-between gap-3 p-3.5 rounded-lg border transition-colors ${
                        contact.isPrimary
                          ? 'sm:col-span-2 bg-[#C6A45C]/15 border-[#C6A45C]/60 hover:bg-[#C6A45C]/25'
                          : 'bg-white/[0.04] border-white/12 hover:border-[#C6A45C]/50 hover:bg-white/[0.08]'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#DEC385]">
                          {contact.region} · {contact.label}
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-white mt-0.5 tabular-nums">
                          {contact.display}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#DEC385] group-hover:text-white shrink-0">
                        <span>Chat</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Consultation Form Column */}
            <div className="lg:col-span-6">
              <div className="bg-white text-[#123D32] rounded-xl p-6 sm:p-8 border border-[#C6A45C]/30 shadow-xl">
                <h3 className="font-serif text-2xl font-semibold text-[#123D32] mb-1">
                  Formulir Konsultasi Cepat
                </h3>
                <p className="text-sm text-[#123D32]/70 mb-6">
                  Pilih kantor tujuan atau mitra wilayah untuk langsung terhubung via WhatsApp.
                </p>

                {submittedUrl ? (
                  <div className="p-6 rounded-lg bg-[#F7F3E9] border border-[#C6A45C]/40 text-center space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-[#123D32] mx-auto" />
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-[#123D32]">
                        Pesan Konsultasi Siap Dikirim
                      </h4>
                      <p className="text-sm text-[#123D32]/75 mt-1">
                        Tujuan: <span className="font-semibold">{submittedTargetLabel}</span>
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#F7F3E9] bg-[#123D32] hover:bg-[#0B2820] rounded-md transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#C6A45C]" />
                        <span>Buka WhatsApp Sekarang</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="px-5 py-3 text-sm font-medium text-[#123D32] bg-white border border-[#123D32]/20 rounded-md hover:bg-[#F7F3E9] transition-colors"
                      >
                        Ubah Data
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    {formError && (
                      <div
                        role="alert"
                        className="p-3 rounded-md bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="consult-name"
                          className="block text-xs font-semibold text-[#123D32] mb-1.5"
                        >
                          Nama Lengkap
                        </label>
                        <input
                          id="consult-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Contoh: Ahmad Fauzi"
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#123D32]/20 bg-[#F7F3E9]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-phone"
                          className="block text-xs font-semibold text-[#123D32] mb-1.5"
                        >
                          Nomor WhatsApp Anda
                        </label>
                        <input
                          id="consult-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Contoh: 0812xxxxxxxx"
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#123D32]/20 bg-[#F7F3E9]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="consult-program"
                          className="block text-xs font-semibold text-[#123D32] mb-1.5"
                        >
                          Program yang Diminati
                        </label>
                        <select
                          id="consult-program"
                          value={program}
                          onChange={(e) => setProgram(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#123D32]/20 bg-[#F7F3E9]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]"
                        >
                          <option value="Umroh Reguler">Umroh Reguler</option>
                          <option value="Umroh Ramadhan">Umroh Ramadhan</option>
                          <option value="Umroh Plus Turki">Umroh Plus Turki</option>
                          <option value="Haji Reguler">Haji Reguler</option>
                          <option value="Haji Khusus">Haji Khusus</option>
                          <option value="Konsultasi Umum Haji & Umroh">
                            Konsultasi Umum Haji & Umroh
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="consult-target"
                          className="block text-xs font-semibold text-[#123D32] mb-1.5"
                        >
                          Hubungi Wilayah / Mitra
                        </label>
                        <select
                          id="consult-target"
                          value={targetWaNumber}
                          onChange={(e) => setTargetWaNumber(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#123D32]/20 bg-[#F7F3E9]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]"
                        >
                          {WHATSAPP_CONTACTS.map((contact) => (
                            <option key={contact.id} value={contact.waNumber}>
                              {contact.region} ({contact.display})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-month"
                        className="block text-xs font-semibold text-[#123D32] mb-1.5"
                      >
                        Rencana Keberangkatan (Opsional)
                      </label>
                      <input
                        id="consult-month"
                        type="text"
                        value={plannedMonth}
                        onChange={(e) => setPlannedMonth(e.target.value)}
                        placeholder="Contoh: Juni 2027 / Ramadhan"
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#123D32]/20 bg-[#F7F3E9]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-notes"
                        className="block text-xs font-semibold text-[#123D32] mb-1.5"
                      >
                        Pertanyaan atau Catatan (Opsional)
                      </label>
                      <textarea
                        id="consult-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tuliskan jumlah calon jamaah atau pertanyaan Anda..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#123D32]/20 bg-[#F7F3E9]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C6A45C]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#F7F3E9] bg-[#123D32] hover:bg-[#0B2820] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
                    >
                      <Send className="w-4 h-4 text-[#C6A45C]" />
                      <span>Kirim Konsultasi via WhatsApp</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
