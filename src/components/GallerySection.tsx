import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/travelData';
import { DocumentarySlotVisual, GeometricDivider } from './IslamicOrnament';

function GalleryVisual({
  item,
  contain = false,
}: {
  item: GalleryItem;
  contain?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (item.imageUrl && !failed) {
    return (
      <img
        src={item.imageUrl}
        alt={item.title}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        loading="lazy"
        className={`w-full h-full transition-transform duration-500 ${
          contain
            ? 'object-contain'
            : `object-cover ${item.objectPosition ?? 'object-top'} group-hover:scale-[1.04]`
        }`}
      />
    );
  }

  return <DocumentarySlotVisual category={item.category} title={item.title} />;
}

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="galeri" className="py-20 lg:py-24 bg-white border-t border-[#123D32]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D2E] uppercase mb-2">
            Dokumentasi & Arsip Visual
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#123D32] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Galeri Perjalanan & Kegiatan
          </h2>
          <GeometricDivider />
          <p className="mt-4 text-sm sm:text-base text-[#123D32]/75 leading-relaxed">
            Dokumentasi keberangkatan jamaah, aktivitas ibadah, serta kebersamaan rombongan di
            Tanah Suci.
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter kategori galeri"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C] ${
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left rounded-xl overflow-hidden border border-[#123D32]/12 bg-[#F7F3E9]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <GalleryVisual item={item} />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Expand className="w-4 h-4" />
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#8C6D2E] mb-1">{item.category}</p>
                <h3 className="font-serif text-lg font-semibold text-[#123D32] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#123D32]/72 line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081F19]/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0E3128] rounded-xl overflow-hidden border border-[#C6A45C]/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Tutup lightbox galeri"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#081F19]">
              <GalleryVisual item={activeItem} contain />
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white bg-[#123D32]">
              <div>
                <p className="text-xs font-medium text-[#DEC385] mb-1">{activeItem.category}</p>
                <h3 className="font-serif text-xl font-semibold">{activeItem.title}</h3>
                <p className="text-sm text-[#F7F3E9]/80 mt-1">{activeItem.caption}</p>
              </div>

              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="w-10 h-10 rounded-md border border-[#C6A45C]/40 hover:bg-[#C6A45C] hover:text-[#123D32] text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    aria-label="Foto berikutnya"
                    className="w-10 h-10 rounded-md border border-[#C6A45C]/40 hover:bg-[#C6A45C] hover:text-[#123D32] text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
