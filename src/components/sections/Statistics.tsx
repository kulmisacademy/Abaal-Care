"use client";

import { Users, Heart, MapPin, ThumbsUp } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/data";

const STAT_ICONS = [Users, ThumbsUp, MapPin, Heart];

export function Statistics() {
  return (
    <section className="section-padding bg-gradient-brand relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-orange/20 rounded-full blur-[100px]" />

      <div className="container-custom relative z-10">
        <SectionHeader
          light
          label="Our Impact"
          title="Trusted by Thousands Across Somalia"
          description="Numbers that reflect our commitment to health and wellness."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 -mt-8">
          {STATS.map((stat, i) => {
            const Icon = STAT_ICONS[i];
            return (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="stat-card group hover:bg-white/15 transition-colors duration-500">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon size={22} className="text-brand-orange" />
                  </div>
                  <p className="text-3xl md:text-5xl font-heading font-bold text-white mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                  </p>
                  <p className="text-white/70 font-medium text-sm uppercase tracking-wider">{stat.label}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
