import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/constants";

export function BrandLogo({
  size = "md",
  showText = true,
  variant = "default",
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  variant?: "default" | "light" | "dark";
  className?: string;
}) {
  const sizes = {
    sm: { img: 36, text: "text-sm", sub: "text-[10px]" },
    md: { img: 44, text: "text-base", sub: "text-[11px]" },
    lg: { img: 80, text: "text-xl", sub: "text-xs" },
    xl: { img: 140, text: "text-3xl", sub: "text-sm" },
  };
  const s = sizes[size];
  const titleClass =
    variant === "light" ? "text-white" : variant === "dark" ? "text-white" : "text-brand-purple";
  const subClass =
    variant === "light" ? "text-white/70" : variant === "dark" ? "text-gray-400" : "text-gray-500";

  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      <div className="relative shrink-0">
        <Image
          src="/logo.jpg"
          alt={SITE_CONFIG.name}
          width={s.img}
          height={s.img}
          className="rounded-xl transition-transform group-hover:scale-105 shadow-sm"
        />
      </div>
      {showText && (
        <div className="hidden sm:block">
          <span className={`font-heading font-bold leading-tight ${titleClass} ${s.text}`}>
            Abaal Care
          </span>
          <span className={`block ${subClass} ${s.sub}`}>& Supplements</span>
        </div>
      )}
    </Link>
  );
}

export function LogoShowcase({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-3xl overflow-hidden aspect-[4/3] shadow-card ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/10 via-white to-brand-orange/10" />
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="relative z-10 flex flex-col items-center justify-center p-8 text-center">
        <Image
          src="/logo.jpg"
          alt={SITE_CONFIG.name}
          width={160}
          height={160}
          className="rounded-3xl shadow-lg mb-6"
          priority
        />
        <h3 className="font-heading font-bold text-2xl text-brand-purple">Abaal Care</h3>
        <p className="text-brand-orange font-semibold text-sm mt-1">& Supplements</p>
        <p className="text-gray-500 text-sm mt-4 max-w-xs">
          Somalia&apos;s trusted source for premium health & nutrition products
        </p>
      </div>
    </div>
  );
}
