import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, User, Share2 } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = BLOG_POSTS.find((p) => p.id === id);
  if (!post) return { title: "Article Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;
  const post = BLOG_POSTS.find((p) => p.id === id);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <>
      <section className="pt-32 pb-8">
        <div className="container-custom px-4 sm:px-6 lg:px-8 max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-gray-600 hover:text-brand-purple transition-colors mb-8">
            <ArrowLeft size={18} />
            Back to Blog
          </Link>

          <span className="text-brand-orange text-sm font-medium uppercase">{post.category}</span>
          <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mt-3 mb-6">{post.title}</h1>

          <div className="flex items-center gap-6 text-sm text-gray-500 mb-8">
            <span className="flex items-center gap-2"><User size={16} />{post.author}</span>
            <span className="flex items-center gap-2"><Clock size={16} />{post.readTime}</span>
            <span>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
          </div>

          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden mb-10 shadow-card">
            <Image src={post.image} alt={post.title} fill className="object-cover" priority />
          </div>

          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-4">
            <p>{post.excerpt}</p>
            <p>
              At Abaal Care & Supplements, we believe that informed decisions lead to better health outcomes.
              This article provides evidence-based insights to help you on your wellness journey.
            </p>
            <p>
              Whether you&apos;re a beginner exploring supplements for the first time or an experienced athlete
              looking to optimize your nutrition, our team is here to provide expert guidance tailored to your needs.
            </p>
            <p>
              Remember to always consult with a healthcare professional before starting any new supplement regimen,
              especially if you have existing health conditions or take prescription medications.
            </p>
          </div>

          <div className="flex items-center gap-4 mt-10 pt-8 border-t border-gray-100">
            <span className="text-sm text-gray-500">Share:</span>
            <button className="p-2 rounded-full hover:bg-brand-purple/10 text-brand-purple transition-colors" aria-label="Share">
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding bg-surface-light">
          <div className="container-custom max-w-4xl">
            <h2 className="font-heading font-bold text-2xl mb-8">Related Articles</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {related.map((p) => (
                <Link key={p.id} href={`/blog/${p.id}`} className="bg-white rounded-2xl p-4 shadow-card card-hover flex gap-4">
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
                    <Image src={p.image} alt={p.title} fill className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm line-clamp-2">{p.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{p.readTime}</p>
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
