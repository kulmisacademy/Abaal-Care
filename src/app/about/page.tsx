import type { Metadata } from "next";
import Link from "next/link";
import { Target, Eye, Heart, Users, Award, Globe } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { LogoShowcase } from "@/components/ui/BrandLogo";
import { FadeIn } from "@/components/ui/FadeIn";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Abaal Care & Supplements - Somalia's most trusted health and supplements company.",
};

const VALUES = [
  { icon: Heart, title: "Integrity", description: "We only sell 100% authentic products from authorized suppliers." },
  { icon: Users, title: "Customer First", description: "Your health goals are our priority. We provide expert guidance." },
  { icon: Award, title: "Excellence", description: "We maintain the highest standards in product quality and service." },
  { icon: Globe, title: "Accessibility", description: "Making premium health products accessible across Somalia." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="Who We Are"
        title={
          <>
            About <span className="gradient-text">Abaal Care</span>
          </>
        }
        description="Pioneering premium health and nutrition in Somalia since day one."
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <LogoShowcase />
            </FadeIn>
            <FadeIn direction="right" delay={0.2}>
              <h2 className="font-heading font-bold text-3xl mb-6">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Abaal Care & Supplements was born from a passion for health and a vision to bring
                world-class nutrition products to Somalia. What started as a small supplement shop
                in Mogadishu has grown into the country&apos;s most trusted health brand.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                We recognized that Somalis deserved access to the same premium supplements used by
                athletes and health enthusiasts worldwide. Today, we proudly distribute brands like
                NOW Foods, Optimum Nutrition, and Nature Made across our branches.
              </p>
              <p className="text-gray-600 leading-relaxed">
                With over 1.3 million social likes and 84,000+ followers, our community continues
                to grow as more people discover the Abaal Care difference.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-light">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn>
              <div className="text-center p-8 rounded-3xl bg-white shadow-card">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-brand-purple/10 flex items-center justify-center">
                  <Target className="text-brand-purple" size={32} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">Our Mission</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  To empower every Somali to live healthier by providing authentic, premium
                  supplements and expert nutritional guidance.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="text-center p-8 rounded-3xl bg-white shadow-card">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-brand-orange/10 flex items-center justify-center">
                  <Eye className="text-brand-orange" size={32} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">Our Vision</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  To become East Africa&apos;s leading health and supplements company, setting the
                  standard for quality, trust, and innovation.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="text-center p-8 rounded-3xl bg-white shadow-card">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-brand-purple/10 flex items-center justify-center">
                  <Heart className="text-brand-purple" size={32} />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">Why We Exist</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Health is a fundamental right. We exist to bridge the gap between world-class
                  nutrition and the Somali community.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl">
              Our <span className="gradient-text">Core Values</span>
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                <div className="p-6 rounded-3xl border border-gray-100 text-center card-hover">
                  <v.icon className="mx-auto mb-4 text-brand-purple" size={32} />
                  <h3 className="font-heading font-bold mb-2">{v.title}</h3>
                  <p className="text-gray-600 text-sm">{v.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-brand">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-heading font-bold text-white">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                  </p>
                  <p className="text-white/80 mt-1">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-light text-center">
        <div className="container-custom">
          <FadeIn>
            <h2 className="font-heading font-bold text-3xl mb-6">Ready to Get Started?</h2>
            <Link href="/products" className="btn-cta">
              Explore Our Products
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
