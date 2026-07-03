"use client";

import { FadeIn } from "@/components/ui/FadeIn";

interface SectionHeaderProps {
  label: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  label,
  title,
  description,
  align = "center",
  light = false,
  className = "",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <FadeIn className={`max-w-3xl mb-10 md:mb-12 ${alignClass} ${className}`}>
      <span className={light ? "section-label-light" : "section-label"}>
        <span className={`w-1.5 h-1.5 rounded-full ${light ? "bg-white" : "bg-brand-orange"}`} />
        {label}
      </span>
      <h2
        className={`font-heading font-bold text-3xl sm:text-4xl md:text-5xl mt-5 mb-5 leading-[1.15] text-balance ${
          light ? "text-white" : "text-surface-dark"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-base md:text-lg leading-relaxed max-w-2xl ${align === "center" ? "mx-auto" : ""} ${light ? "text-white/80" : "text-gray-500"}`}>
          {description}
        </p>
      )}
      <div className={`mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-brand-purple to-brand-orange ${align === "center" ? "mx-auto" : ""}`} />
    </FadeIn>
  );
}
