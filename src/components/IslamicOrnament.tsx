import React from 'react';

export function SamaraBrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="8.5"
        y="8.5"
        width="23"
        height="23"
        transform="rotate(45 20 3.7)"
        stroke="#C6A45C"
        strokeWidth="1.25"
      />
      <rect x="8.5" y="8.5" width="23" height="23" stroke="#C6A45C" strokeWidth="1.25" />
      <circle cx="20" cy="20" r="5.5" stroke="#C6A45C" strokeWidth="1.25" />
      <path d="M20 12V28M12 20H28" stroke="#C6A45C" strokeWidth="0.9" strokeOpacity="0.6" />
    </svg>
  );
}

export function GeometricDivider({ dark = false }: { dark?: boolean }) {
  const strokeColor = dark ? '#C6A45C' : '#C6A45C';
  const lineClass = dark ? 'bg-[#C6A45C]/25' : 'bg-[#123D32]/15';

  return (
    <div className="flex items-center justify-center gap-4 my-2" aria-hidden="true">
      <div className={`h-px w-12 sm:w-20 ${lineClass}`} />
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <polygon
          points="12,2 14.8,9.2 22,12 14.8,14.8 12,22 9.2,14.8 2,12 9.2,9.2"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
      </svg>
      <div className={`h-px w-12 sm:w-20 ${lineClass}`} />
    </div>
  );
}

export function DestinationArchitecturalArt({
  motifType,
  title,
}: {
  motifType: 'jabal-rahmah' | 'jabal-uhud' | 'masjid-quba';
  title: string;
}) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#123D32] via-[#0F3329] to-[#0B251E] flex flex-col items-center justify-center p-6 overflow-hidden select-none">
      <div className="absolute inset-0 islamic-lattice-dark opacity-70" />
      <div className="relative z-10 flex flex-col items-center text-center">
        {motifType === 'jabal-rahmah' && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3"
            fill="none"
            aria-label={title}
          >
            <path
              d="M15 102 C45 62, 65 44, 90 42 C115 44, 135 62, 165 102"
              stroke="#C6A45C"
              strokeWidth="1.5"
              fill="#C6A45C"
              fillOpacity="0.08"
            />
            <rect x="86" y="18" width="8" height="24" stroke="#C6A45C" strokeWidth="1.5" />
            <line x1="25" y1="102" x2="155" y2="102" stroke="#C6A45C" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="142" cy="28" r="10" stroke="#C6A45C" strokeWidth="1" strokeOpacity="0.45" />
          </svg>
        )}

        {motifType === 'jabal-uhud' && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3"
            fill="none"
            aria-label={title}
          >
            <path
              d="M10 102 L48 48 L74 66 L108 32 L138 62 L170 102"
              stroke="#C6A45C"
              strokeWidth="1.5"
              fill="#C6A45C"
              fillOpacity="0.08"
            />
            <path
              d="M32 102 L68 68 L98 84 L126 56 L154 102"
              stroke="#DEC385"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            <line x1="12" y1="102" x2="168" y2="102" stroke="#C6A45C" strokeWidth="1" strokeOpacity="0.5" />
          </svg>
        )}

        {motifType === 'masjid-quba' && (
          <svg
            viewBox="0 0 180 120"
            className="w-40 h-28 mb-3"
            fill="none"
            aria-label={title}
          >
            <path
              d="M65 60 C65 38, 115 38, 115 60"
              stroke="#C6A45C"
              strokeWidth="1.5"
              fill="#C6A45C"
              fillOpacity="0.1"
            />
            <path d="M40 64 C40 48, 62 48, 62 64" stroke="#C6A45C" strokeWidth="1.2" />
            <path d="M118 64 C118 48, 140 48, 140 64" stroke="#C6A45C" strokeWidth="1.2" />
            <rect x="28" y="64" width="124" height="38" stroke="#C6A45C" strokeWidth="1.2" />
            <path d="M36 22 V64 M144 22 V64" stroke="#C6A45C" strokeWidth="1.5" />
            <path d="M82 102 V80 C82 74, 98 74, 98 80 V102" stroke="#C6A45C" strokeWidth="1.2" />
          </svg>
        )}
        <span className="text-[11px] tracking-[0.22em] uppercase text-[#DEC385]/80 font-medium">
          Ziarah Tanah Suci
        </span>
      </div>
    </div>
  );
}

export function DocumentarySlotVisual({
  category,
  title,
}: {
  category: string;
  title: string;
}) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#F7F3E9] to-[#EFE7D4] border border-[#123D32]/10 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      <div className="absolute inset-0 islamic-lattice-subtle opacity-90" />
      <div className="relative z-10 max-w-xs">
        <div className="mx-auto mb-3 w-11 h-11 rounded-full border border-[#C6A45C]/50 bg-white/80 flex items-center justify-center">
          <SamaraBrandMark className="w-6 h-6" />
        </div>
        <p className="text-xs font-medium text-[#8C6D2E] tracking-wide mb-1">{category}</p>
        <p className="font-serif text-base font-semibold text-[#123D32] leading-snug">{title}</p>
        <p className="mt-2 text-xs text-[#123D32]/65">
          Slot arsip foto resmi siap diperbarui
        </p>
      </div>
    </div>
  );
}
