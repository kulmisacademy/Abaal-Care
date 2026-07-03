"use client";

import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SITE_CONFIG, getWhatsAppLink } from "@/lib/constants";

export function ContactCTA() {
  return (
    <section className="pb-12 md:pb-16">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative rounded-3xl overflow-hidden bg-gradient-brand px-6 py-10 md:px-12 md:py-12 shadow-glow">
            <div className="absolute inset-0 dot-pattern opacity-10 pointer-events-none" />
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-brand-orange/30 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-10 items-center">
              <div className="hidden md:block">
                <Image
                  src="/logo.jpg"
                  alt="Abaal Care"
                  width={80}
                  height={80}
                  className="rounded-2xl shadow-lg ring-2 ring-white/20"
                />
              </div>

              <div>
                <span className="section-label-light !text-[10px] !py-1 !px-3 mb-4 inline-flex">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  We&apos;re Here to Help
                </span>
                <h2 className="font-heading font-bold text-xl md:text-3xl text-white leading-tight">
                  Need help choosing the right supplement?
                </h2>
                <p className="text-white/75 text-sm md:text-base mt-2 max-w-lg">
                  Message us on WhatsApp for personalized recommendations, pricing, and fast delivery across Mogadishu.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-brand-purple font-bold text-sm hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  <MessageCircle size={18} />
                  WhatsApp Order
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="btn-glass text-sm px-6 py-3 justify-center"
                >
                  <Phone size={18} />
                  {SITE_CONFIG.phone}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 text-white/80 hover:text-white text-sm font-semibold transition-colors"
                >
                  Contact page
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
