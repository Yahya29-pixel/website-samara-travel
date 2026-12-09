import React from 'react';
import {
  Armchair,
  Compass,
  FileCheck2,
  HeartHandshake,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { ADVANTAGES, AdvantageItem } from '../data/travelData';
import { GeometricDivider } from './IslamicOrnament';

const ICON_MAP: Record<AdvantageItem['iconKey'], React.ComponentType<{ className?: string }>> = {
  shield: ShieldCheck,
  users: Users,
  compass: Compass,
  fileCheck: FileCheck2,
  armchair: Armchair,
  heartHandshake: HeartHandshake,
};

export function AdvantagesSection() {
  return (
    <section id="keunggulan" className="py-20 lg:py-24 bg-[#F7F3E9] islamic-lattice-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D2E] uppercase mb-2">
            Prinsip Pelayanan Samara Travel
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#123D32] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Mengapa Memilih Samara Travel?
          </h2>
          <GeometricDivider />
          <p className="mt-4 font-serif text-lg sm:text-xl text-[#123D32] font-medium leading-relaxed">
            “Samara Travel menghantarkan jamaah dari pintu rumah ke pintu Ka&apos;bah, sehingga
            menjadi umroh yang bahagia.”
          </p>
          <p className="mt-2.5 text-sm sm:text-base text-[#123D32]/78 leading-relaxed">
            Perjalanan Suci, Kenangan Abadi. Kami berkomitmen menghadirkan pengalaman persiapan dan
            pendampingan ibadah yang tertata, jujur, dan menenangkan hati.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVANTAGES.map((item) => {
            const Icon = ICON_MAP[item.iconKey];
            return (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-[#123D32]/10 p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#123D32]/[0.05] border border-[#C6A45C]/30 flex items-center justify-center text-[#123D32]">
                      <Icon className="w-5 h-5 text-[#123D32]" />
                    </div>
                    <span className="font-serif text-sm font-semibold text-[#C6A45C] tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#123D32] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#123D32]/75 leading-relaxed">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
