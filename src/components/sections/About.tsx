"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/data";

const HIGHLIGHTS = [
  "Authorized brand distributor",
  "Expert nutrition guidance",
  "Nationwide delivery",
];

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-60" />
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <FadeIn direction="left">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-purple/15 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-brand-orange/15 rounded-full blur-3xl" />
              <div className="image-frame aspect-[4/5] lg:aspect-[4/3]">
                <Image
                  src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80"
                  alt="Abaal Care supplement store"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 md:-bottom-8 md:-right-8 glass rounded-3xl p-6 shadow-glass hidden sm:flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center text-white font-heading font-bold text-xl">
                  <AnimatedCounter value={10} suffix="+" />
                </div>
                <div>
                  <p className="font-heading font-bold text-surface-dark">Years</p>
                  <p className="text-sm text-gray-500">of Excellence</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.15}>
            <SectionHeader
              align="left"
              label="About Us"
              title={
                <>
                  Somalia&apos;s Most Trusted{" "}
                  <span className="gradient-text">Health Partner</span>
                </>
              }
              description="Bringing world-class nutrition to every corner of Somalia with authenticity you can trust."
              className="mb-10 !max-w-none"
            />

            <p className="text-gray-500 leading-relaxed mb-4 -mt-8">
              Abaal Care & Supplements was founded with a simple mission: to bring world-class
              health and nutrition products to Somalia. We are authorized distributors of
              internationally renowned brands, ensuring every product is 100% authentic.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              With over 84,000 followers and 3+ branches across the country, we&apos;ve helped
              thousands achieve their health and fitness goals through premium supplements.
            </p>

            <ul className="space-y-3 mb-10">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-600">
                  <CheckCircle2 size={18} className="text-brand-orange shrink-0" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-2xl bg-white shadow-card border border-gray-50">
                  <p className="text-lg md:text-xl font-heading font-bold gradient-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 mt-1 font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn-primary group">
              Learn More
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
