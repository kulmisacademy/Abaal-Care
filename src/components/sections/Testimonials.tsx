"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      <div className="container-custom relative z-10">
        <SectionHeader
          label="Testimonials"
          title={
            <>
              What Our <span className="gradient-text">Customers Say</span>
            </>
          }
          description="Join thousands of satisfied customers who trust Abaal Care for their health needs."
        />

        <FadeIn delay={0.15}>
          <div className="relative max-w-4xl mx-auto -mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.45 }}
                className="card-premium p-8 md:p-12 lg:p-14 bg-gradient-card"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="relative shrink-0">
                    <div className="absolute -inset-2 bg-gradient-to-br from-brand-purple/20 to-brand-orange/20 rounded-full blur-lg" />
                    <Image
                      src={TESTIMONIALS[current].image}
                      alt={TESTIMONIALS[current].name}
                      width={80}
                      height={80}
                      className="relative rounded-full object-cover ring-4 ring-white shadow-card"
                    />
                  </div>
                  <div className="flex-1">
                    <Quote className="text-brand-purple/20 mb-4" size={36} />
                    <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-6 font-medium">
                      &ldquo;{TESTIMONIALS[current].content}&rdquo;
                    </p>
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < TESTIMONIALS[current].rating
                              ? "text-brand-orange fill-brand-orange"
                              : "text-gray-200"
                          }
                        />
                      ))}
                    </div>
                    <div>
                      <p className="font-heading font-bold text-lg text-surface-dark">{TESTIMONIALS[current].name}</p>
                      <p className="text-brand-purple text-sm font-medium">{TESTIMONIALS[current].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 md:-translate-x-14 p-3.5 rounded-2xl bg-white shadow-card hover:bg-brand-purple hover:text-white transition-all border border-gray-100"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 md:translate-x-14 p-3.5 rounded-2xl bg-white shadow-card hover:bg-brand-purple hover:text-white transition-all border border-gray-100"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>

            <div className="flex justify-center gap-2 mt-10">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-brand-purple w-10" : "bg-gray-200 w-2 hover:bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
