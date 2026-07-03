"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductCard } from "@/components/products/ProductCard";
import { PRODUCTS, CATEGORIES } from "@/lib/data";

export default function ProductsPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCategory = category === "All" || p.category === category;
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [category, search]);

  return (
    <>
      <PageHeader
        label="Shop"
        title={
          <>
            Our <span className="gradient-text">Products</span>
          </>
        }
        description="Premium vitamins, sports nutrition, and supplements from trusted international brands."
      />

      <section className="section-padding pt-12">
        <div className="container-custom">
          <FadeIn className="mb-12">
            <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between p-5 md:p-6 rounded-3xl bg-white shadow-card border border-gray-100/80">
              <div className="relative flex-1 max-w-lg">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search products, brands..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input-premium pl-14 rounded-2xl"
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                <SlidersHorizontal size={16} className="text-brand-purple" />
                {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    category === cat
                      ? "bg-gradient-to-r from-brand-purple to-brand-purple-light text-white shadow-lg shadow-brand-purple/25 scale-105"
                      : "bg-white text-gray-500 border border-gray-100 hover:border-brand-purple/30 hover:text-brand-purple shadow-sm"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeIn>

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-brand-purple/10 flex items-center justify-center">
                <Search size={28} className="text-brand-purple" />
              </div>
              <p className="text-gray-500 text-lg font-medium">No products found</p>
              <p className="text-gray-400 text-sm mt-2">Try a different search or category</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 items-start">
              {filtered.map((product, i) => (
                <FadeIn key={product.id} delay={i * 0.04}>
                  <ProductCard product={product} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
