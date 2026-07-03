"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { BRANDS } from "@/lib/data";

export function BrandsSection() {
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section id="brands" className="section-padding bg-surface-light overflow-hidden relative">
      <div className="absolute inset-0 mesh-gradient opacity-40" />
      <div className="container-custom relative z-10">
        <SectionHeader
          label="Our Partners"
          title={
            <>
              Official <span className="gradient-text">Brand Partners</span>
            </>
          }
          description="Authorized distributor of world-renowned health and nutrition brands."
        />
      </div>

      <div className="relative mt-4">
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-surface-light to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-surface-light to-transparent z-10" />

        <div className="flex animate-brand-scroll py-2">
          {doubled.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex-shrink-0 mx-4 px-8 py-7 rounded-4xl bg-white border border-gray-100/80 shadow-card min-w-[200px] md:min-w-[240px] text-center card-hover group"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center shadow-lg shadow-brand-purple/25 group-hover:scale-110 transition-transform duration-500">
                <span className="text-white font-heading font-bold text-lg">{brand.logo}</span>
              </div>
              <p className="font-heading font-semibold text-gray-800 text-sm">{brand.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
