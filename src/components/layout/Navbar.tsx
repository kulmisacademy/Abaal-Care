"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ShoppingBag } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/brands", label: "Brands" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showSolid = scrolled || !isHome;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4">
      <nav
        className={`container-custom mx-auto flex items-center justify-between transition-all duration-500 rounded-full px-4 sm:px-6 ${
          showSolid
            ? "glass shadow-glass py-2.5"
            : "bg-transparent py-2"
        }`}
      >
        <BrandLogo
          size="md"
          variant={showSolid ? "default" : "light"}
          className="shrink-0"
        />

        <div className={`hidden lg:flex items-center gap-1 p-1 rounded-full transition-colors ${showSolid ? "bg-surface-muted/80" : "bg-white/10 backdrop-blur-md border border-white/15"}`}>
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-pill text-sm font-medium transition-all ${
                  active
                    ? showSolid
                      ? "nav-pill-active"
                      : "bg-white/20 text-white font-semibold"
                    : showSolid
                      ? "text-gray-600 hover:text-brand-purple hover:bg-white"
                      : "text-white/85 hover:text-white hover:bg-white/15"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              showSolid ? "text-gray-600 hover:text-brand-purple" : "text-white/90 hover:text-white"
            }`}
          >
            <Phone size={15} />
            <span className="hidden xl:inline">{SITE_CONFIG.phone}</span>
          </a>
          <Link href="/products" className="btn-cta text-sm py-2.5 px-5">
            <ShoppingBag size={16} />
            Shop Now
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden p-2.5 rounded-full transition-colors ${
            showSolid ? "hover:bg-brand-purple/10 text-brand-purple" : "hover:bg-white/15 text-white"
          }`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden container-custom mx-auto mt-3 glass rounded-3xl overflow-hidden shadow-glass"
          >
            <div className="px-4 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3.5 rounded-2xl font-medium transition-colors ${
                    pathname === link.href
                      ? "bg-brand-purple/10 text-brand-purple"
                      : "text-gray-700 hover:bg-surface-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/products"
                onClick={() => setIsOpen(false)}
                className="btn-cta text-center mt-3"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
