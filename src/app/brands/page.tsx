import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { BRANDS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Brands",
  description: "Official brands distributed by Abaal Care & Supplements in Somalia.",
};

export default function BrandsPage() {
  return (
    <>
      <PageHeader
        label="Partners"
        title={
          <>
            Our <span className="gradient-text">Brand Partners</span>
          </>
        }
        description="Authorized distributor of the world&apos;s most trusted health and nutrition brands."
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {BRANDS.map((brand, i) => (
              <FadeIn key={brand.name} delay={i * 0.1}>
                <div className="group p-10 rounded-3xl bg-white border border-gray-100 shadow-card card-hover text-center">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-brand-purple to-brand-orange flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-white font-heading font-bold text-2xl">{brand.logo}</span>
                  </div>
                  <h2 className="font-heading font-bold text-xl mb-3">{brand.name}</h2>
                  <p className="text-gray-500 text-sm mb-6">
                    Premium quality products from one of the world&apos;s leading health brands.
                  </p>
                  <Link
                    href={`/products?category=All`}
                    className="text-brand-purple font-medium text-sm hover:text-brand-orange transition-colors"
                  >
                    View Products →
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
