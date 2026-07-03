"use client";

import {
  Award,
  Shield,
  Headphones,
  Truck,
  Tag,
  Heart,
  LucideIcon,
} from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WHY_CHOOSE_US } from "@/lib/data";

const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  Shield,
  Headphones,
  Truck,
  Tag,
  Heart,
};

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-surface-light relative">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="container-custom relative z-10">
        <SectionHeader
          label="Why Choose Us"
          title={
            <>
              The <span className="gradient-text">Abaal Care</span> Difference
            </>
          }
          description="We go above and beyond to deliver premium health products with exceptional service."
        />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <StaggerItem key={item.title}>
                <div className="group card-premium card-hover p-8 h-full bg-gradient-card">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-brand-purple/5 to-transparent rounded-bl-full" />
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center mb-6 shadow-lg shadow-brand-purple/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <Icon className="text-white" size={26} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-purple/50 mb-2 block">
                    0{i + 1}
                  </span>
                  <h3 className="font-heading font-bold text-xl mb-3 text-surface-dark">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
