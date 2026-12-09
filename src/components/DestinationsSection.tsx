import React, { useEffect, useState } from 'react';
import { MapPin, Maximize2, X } from 'lucide-react';
import { DESTINATIONS, DestinationItem } from '../data/travelData';
import { DestinationArchitecturalArt, GeometricDivider } from './IslamicOrnament';

function DestinationVisual({ item }: { item: DestinationItem }) {
  const [failed, setFailed] = useState(false);

  if (item.imageUrl && !failed) {
    return (
      <img
        src={item.imageUrl}
        alt={`${item.name} di ${item.location}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
    );
  }

  return (
    <DestinationArchitecturalArt
      motifType={item.motifType ?? 'jabal-rahmah'}
      title={item.name}
    />
  );
}

export function DestinationsSection() {
  const [selectedDest, setSelectedDest] = useState<DestinationItem | null>(null);

  useEffect(() => {
    if (!selectedDest) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDest(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDest]);

  return (
    <section id="destinasi" className="py-20 lg:py-24 bg-[#F7F3E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D2E] uppercase mb-2">
            Jejak Spiritual Tanah Suci
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#123D32] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Destinasi Mulia di Makkah & Madinah
          </h2>
          <GeometricDivider />
          <p className="mt-4 text-sm sm:text-base text-[#123D32]/75 leading-relaxed">
            Mengenal tempat-tempat penuh keberkahan yang menjadi bagian dari perjalanan ibadah dan
            ziarah sejarah Islam.
          </p>
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {DESTINATIONS.map((item, idx) => {
            // Editorial span rhythm: first item spans 7 cols, second spans 5, third spans 5, fourth 7, fifth 6, sixth 6
            const spanClasses = [
              'lg:col-span-7',
              'lg:col-span-5',
              'lg:col-span-5',
              'lg:col-span-7',
              'lg:col-span-6',
              'lg:col-span-6',
            ][idx % 6];

            return (
              <article
                key={item.id}
                className={`${spanClasses} group relative rounded-xl overflow-hidden bg-[#123D32] border border-[#123D32]/15 min-h-[300px] sm:min-h-[340px] flex flex-col justify-end`}
              >
                <div className="absolute inset-0">
                  <DestinationVisual item={item} />
                </div>

                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#081F19]/92 via-[#081F19]/45 to-transparent"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => setSelectedDest(item)}
                  aria-label={`Lihat detail destinasi ${item.name}`}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/35 hover:bg-[#C6A45C] text-white hover:text-[#123D32] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                <div className="relative z-10 p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#DEC385] mb-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.kicker}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-white mb-2">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#F7F3E9]/85 leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Destination Story Modal */}
      {selectedDest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081F19]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dest-modal-title"
          onClick={() => setSelectedDest(null)}
        >
          <div
            className="bg-white rounded-xl max-w-xl w-full overflow-hidden border border-[#C6A45C]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 bg-[#123D32]">
              <DestinationVisual item={selectedDest} />
              <button
                type="button"
                onClick={() => setSelectedDest(null)}
                aria-label="Tutup informasi destinasi"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#8C6D2E] mb-1">
                {selectedDest.location} · {selectedDest.kicker}
              </p>
              <h3 id="dest-modal-title" className="font-serif text-2xl font-semibold text-[#123D32] mb-3">
                {selectedDest.name}
              </h3>
              <p className="text-sm sm:text-base text-[#123D32]/82 leading-relaxed mb-4">
                {selectedDest.description}
              </p>
              <div className="p-4 rounded-lg bg-[#F7F3E9] border border-[#123D32]/10">
                <p className="text-xs font-semibold text-[#123D32] mb-1">Makna Perjalanan</p>
                <p className="text-xs sm:text-sm text-[#123D32]/80">{selectedDest.significance}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
