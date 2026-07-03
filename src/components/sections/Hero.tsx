"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Truck, ChevronDown } from "lucide-react";
import { SITE_CONFIG, getWhatsAppLink } from "@/lib/constants";

const TRUST_PILLS = [
  { icon: ShieldCheck, label: "100% Authentic" },
  { icon: Truck, label: "Free Delivery" },
];

export function Hero() {
  return (
    <section className="relative min-h-[58vh] md:min-h-[65vh] max-h-[640px] flex items-end overflow-hidden">
      <Image
        src="/hero.jpg"
        alt="Abaal Care supplements"
        fill
        priority
        className="object-cover object-center scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

      <div className="absolute top-1/4 -right-20 w-72 h-72 rounded-full bg-brand-orange/20 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-16 w-64 h-64 rounded-full bg-brand-purple/25 blur-[90px] pointer-events-none" />

      <div className="relative z-10 container-custom px-4 sm:px-6 lg:px-8 pb-10 md:pb-14 pt-28 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-end">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-5"
            >
              <Image
                src="/logo.jpg"
                alt="Abaal Care"
                width={52}
                height={52}
                className="rounded-xl shadow-lg ring-2 ring-white/20"
              />
              <span className="section-label-light !text-[10px] !py-1 !px-3">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
                Premium Supplements
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-white leading-[1.1] text-balance"
            >
              Boost Your Health,{" "}
              <span className="text-brand-orange text-glow">Boost Your Day</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-white/75 text-sm md:text-base mt-4 max-w-lg leading-relaxed"
            >
              {SITE_CONFIG.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap gap-2 mt-6"
            >
              {TRUST_PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs font-medium"
                >
                  <pill.icon size={14} className="text-brand-orange" />
                  {pill.label}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex flex-wrap gap-3 mt-7"
            >
              <Link href="#products" className="btn-cta px-6 py-3 text-sm group shadow-glow-orange">
                Shop Now
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass px-6 py-3 text-sm"
              >
                <MessageCircle size={17} />
                Order on WhatsApp
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:grid grid-cols-2 gap-3"
          >
            {[
              { value: "13+", label: "Products" },
              { value: "100%", label: "Authentic" },
              { value: "Free", label: "Delivery" },
              { value: "24/7", label: "WhatsApp" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="stat-card px-5 py-4 text-left min-w-[130px]"
              >
                <p className="text-2xl font-heading font-bold text-white">{stat.value}</p>
                <p className="text-white/60 text-xs mt-0.5 font-medium">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#products"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/50 hover:text-white/80 transition-colors"
        aria-label="Scroll to products"
      >
        <span className="text-[10px] uppercase tracking-widest font-medium">Browse</span>
        <ChevronDown size={18} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
