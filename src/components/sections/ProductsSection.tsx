"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search, Package } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS, CATEGORIES } from "@/lib/data";

interface ProductsSectionProps {
  showAll?: boolean;
}

export function ProductsSection({ showAll = false }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const baseItems = showAll ? PRODUCTS : PRODUCTS.filter((p) => p.featured);

  const items = useMemo(() => {
    return baseItems.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [baseItems, activeCategory, search]);

  const availableCategories = useMemo(() => {
    const cats = new Set(baseItems.map((p) => p.category));
    return CATEGORIES.filter((c) => c === "All" || cats.has(c));
  }, [baseItems]);

  return (
    <section id="products" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-surface-light" />
      <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-7">
          <div>
            <span className="section-label">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
              Our Collection
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-surface-dark mt-4 leading-tight">
              Shop <span className="gradient-text">Premium Products</span>
            </h2>
            <p className="text-gray-500 text-sm md:text-base mt-2 max-w-md">
              {baseItems.length} carefully selected supplements — order instantly on WhatsApp
            </p>
          </div>

          {!showAll && (
            <Link href="/products" className="btn-primary text-sm py-2.5 px-5 group shrink-0 self-start lg:self-auto">
              View All
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}
        </div>

        {showAll && (
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-premium !py-3 !pl-11 !pr-4 text-sm w-full"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-brand-purple text-white shadow-lg shadow-brand-purple/25"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-brand-purple/30 hover:text-brand-purple"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {items.length > 0 ? (
          <StaggerContainer
            key={`${activeCategory}-${search}`}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5 items-start"
          >
            {items.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <div className="text-center py-16 rounded-3xl bg-white border border-gray-100 shadow-card">
            <Package size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">No products match your search</p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-3 text-sm text-brand-purple font-semibold hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
