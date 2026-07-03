import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, MessageCircle, ArrowLeft, Check, X } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { getWhatsAppLink } from "@/lib/constants";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <>
      <section className="pt-32 pb-16">
        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-brand-purple transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            Back to Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="relative aspect-[5/3] rounded-2xl overflow-hidden bg-gray-50 shadow-card">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-2"
                priority
              />
              <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-brand-purple text-white text-sm font-medium">
                {product.category}
              </span>
            </div>

            <div>
              <p className="text-brand-orange font-medium mb-2">{product.brand}</p>
              <h1 className="font-heading font-bold text-3xl md:text-4xl mb-4">{product.name}</h1>

              <div className="flex items-center gap-2 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < product.rating ? "text-brand-orange fill-brand-orange" : "text-gray-300"}
                  />
                ))}
                <span className="text-gray-500 text-sm ml-2">({product.rating}.0)</span>
              </div>

              <p className="text-4xl font-heading font-bold text-brand-purple mb-6">
                ${product.price}
              </p>

              <div className="flex items-center gap-2 mb-6">
                {product.inStock ? (
                  <span className="flex items-center gap-1 text-green-600 font-medium">
                    <Check size={18} /> In Stock
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-red-500 font-medium">
                    <X size={18} /> Out of Stock
                  </span>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

              <div className="flex flex-wrap gap-4">
                <a
                  href={getWhatsAppLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta px-8 py-4"
                >
                  <MessageCircle size={20} />
                  Order on WhatsApp
                </a>
                <Link href="/contact" className="btn-outline px-8 py-4">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding bg-surface-light">
          <div className="container-custom">
            <h2 className="font-heading font-bold text-2xl mb-8">Related Products</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  className="bg-white rounded-2xl p-4 shadow-card card-hover flex items-center gap-4"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <Image src={p.image} alt={p.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-sm line-clamp-2">{p.name}</p>
                    <p className="text-brand-purple font-bold">${p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
