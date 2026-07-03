"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, MessageCircle, Eye, Sparkles } from "lucide-react";
import { getWhatsAppLink } from "@/lib/constants";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const detailHref = `/products/${product.id}`;
  const whatsappHref = getWhatsAppLink(product.name);

  return (
    <div className="group card-premium card-hover flex flex-col h-full">
      <div className="relative aspect-[5/3] overflow-hidden bg-gradient-to-br from-gray-50 to-white shrink-0">
        <Link href={detailHref} className="block absolute inset-0 z-0" aria-label={`View ${product.name}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-2 group-hover:scale-[1.04] transition-transform duration-500"
          />
        </Link>

        <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-lg bg-brand-purple/90 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-wide pointer-events-none">
          {product.category}
        </span>

        {product.featured && (
          <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg bg-brand-orange text-white text-[9px] font-bold pointer-events-none">
            <Sparkles size={9} />
            Hot
          </span>
        )}

        {!product.inStock && (
          <span className="absolute top-2.5 right-2.5 z-10 px-2 py-0.5 rounded-lg bg-red-500 text-white text-[9px] font-bold pointer-events-none">
            Sold Out
          </span>
        )}

        <div className="absolute inset-0 z-20 bg-gradient-to-t from-brand-purple/50 via-brand-purple/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-4 gap-2 pointer-events-none">
          <Link
            href={detailHref}
            className="pointer-events-auto p-2.5 rounded-xl bg-white text-brand-purple hover:bg-brand-purple hover:text-white transition-all shadow-lg"
            aria-label="View details"
          >
            <Eye size={16} />
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto p-2.5 rounded-xl bg-brand-orange text-white hover:bg-brand-orange-dark transition-all shadow-lg"
            aria-label="Order on WhatsApp"
          >
            <MessageCircle size={16} />
          </a>
        </div>
      </div>

      <div className="p-3.5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-1 mb-1.5">
          <p className="text-[10px] text-brand-orange font-bold uppercase tracking-wide truncate">{product.brand}</p>
          <div className="flex shrink-0 gap-px">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={10}
                className={i < product.rating ? "text-brand-orange fill-brand-orange" : "text-gray-200"}
              />
            ))}
          </div>
        </div>

        <Link href={detailHref} className="flex-1">
          <h3 className="font-heading font-bold text-sm md:text-[15px] mb-2 line-clamp-2 group-hover:text-brand-purple transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between gap-2 mt-auto pt-1">
          <div className="min-w-0">
            <span className="text-lg font-heading font-bold text-brand-purple">${product.price}</span>
            <span className={`ml-1.5 text-[10px] font-semibold ${product.inStock ? "text-emerald-600" : "text-red-500"}`}>
              {product.inStock ? "In Stock" : "Out"}
            </span>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta text-[10px] py-2 px-3 shrink-0"
          >
            <MessageCircle size={12} />
            Order
          </a>
        </div>
      </div>
    </div>
  );
}
