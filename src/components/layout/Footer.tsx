"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const FOOTER_LINKS = {
  quick: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products" },
    { href: "/brands", label: "Brands" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  products: [
    { href: "/products?category=Vitamins", label: "Vitamins" },
    { href: "/products?category=Minerals", label: "Minerals" },
    { href: "/products?category=Sports+Nutrition", label: "Sports Nutrition" },
    { href: "/products?category=Gummies", label: "Gummies" },
    { href: "/products?category=Beauty+Supplements", label: "Beauty" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-surface-dark text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-purple via-brand-orange to-brand-purple" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-[120px]" />

      <div className="section-padding container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div className="lg:col-span-1">
            <BrandLogo size="lg" variant="dark" className="mb-6" />
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Somalia&apos;s most trusted health and supplements company. Premium products, professional support.
            </p>
            <div className="flex gap-3">
              {[
                { href: SITE_CONFIG.social.facebook, icon: Facebook, label: "Facebook" },
                { href: SITE_CONFIG.social.instagram, icon: Instagram, label: "Instagram" },
                { href: SITE_CONFIG.social.twitter, icon: Twitter, label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-brand-purple hover:border-brand-purple transition-all hover:-translate-y-0.5"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-gray-300 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.quick.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex items-center gap-1 text-gray-400 hover:text-brand-orange transition-colors text-sm">
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-gray-300 mb-6">Products</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.products.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex items-center gap-1 text-gray-400 hover:text-brand-orange transition-colors text-sm">
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-gray-300 mb-6">Stay Connected</h4>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={16} className="text-brand-orange shrink-0 mt-0.5" />
                {SITE_CONFIG.address}
              </li>
              <li>
                <a href={`tel:${SITE_CONFIG.phone}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-brand-orange transition-colors">
                  <Phone size={16} className="text-brand-orange shrink-0" />
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-3 text-sm text-gray-400 hover:text-brand-orange transition-colors">
                  <Mail size={16} className="text-brand-orange shrink-0" />
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>

            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/20 transition-all"
              />
              <button type="submit" className="p-3 rounded-xl bg-brand-orange hover:bg-brand-orange-dark transition-colors shadow-glow-orange">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs uppercase tracking-widest">
            Premium Healthcare & Supplements
          </p>
        </div>
      </div>
    </footer>
  );
}
