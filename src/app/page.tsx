import { Hero } from "@/components/sections/Hero";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { HomeTrustBar } from "@/components/sections/HomeTrustBar";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductsSection showAll />
      <HomeTrustBar />
      <ContactCTA />
    </>
  );
}
