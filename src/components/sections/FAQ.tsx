"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, HelpCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FAQS } from "@/lib/data";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>("1");
  const [search, setSearch] = useState("");

  const filtered = FAQS.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="faq" className="section-padding bg-surface-light relative">
      <div className="absolute inset-0 dot-pattern opacity-25" />
      <div className="container-custom relative z-10">
        <SectionHeader
          label="FAQ"
          title={
            <>
              Frequently Asked <span className="gradient-text">Questions</span>
            </>
          }
          description="Find answers to common questions about our products, orders, and services."
        />

        <FadeIn delay={0.1} className="max-w-3xl mx-auto mb-10 -mt-8">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-14 py-4 rounded-full shadow-card"
            />
          </div>
        </FadeIn>

        <div className="max-w-3xl mx-auto space-y-3">
          {filtered.map((faq, i) => (
            <FadeIn key={faq.id} delay={i * 0.04}>
              <div
                className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                  openId === faq.id
                    ? "bg-white shadow-card-hover border border-brand-purple/20"
                    : "bg-white shadow-card border border-gray-100/80"
                }`}
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center gap-4 p-5 md:p-6 text-left hover:bg-surface-muted/50 transition-colors"
                >
                  <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    openId === faq.id ? "bg-brand-purple text-white" : "bg-brand-purple/10 text-brand-purple"
                  }`}>
                    <HelpCircle size={18} />
                  </div>
                  <span className="font-heading font-semibold pr-4 flex-1 text-surface-dark">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`text-brand-purple shrink-0 transition-transform duration-300 ${
                      openId === faq.id ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 pl-[4.5rem] text-gray-500 leading-relaxed border-t border-gray-50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
