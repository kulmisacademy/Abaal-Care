import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, User } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { BLOG_POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Health tips, nutrition advice, and supplement guides from Abaal Care.",
};

const CATEGORIES = [...new Set(BLOG_POSTS.map((p) => p.category))];

export default function BlogPage() {
  const featured = BLOG_POSTS.filter((p) => p.featured);

  return (
    <>
      <PageHeader
        label="Insights"
        title={
          <>
            Health <span className="gradient-text">Blog</span>
          </>
        }
        description="Expert tips, nutrition advice, and supplement guides for a healthier lifestyle."
      />

      {featured.length > 0 && (
        <section className="section-padding bg-surface-light">
          <div className="container-custom">
            <h2 className="font-heading font-bold text-2xl mb-8">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featured.map((post, i) => (
                <FadeIn key={post.id} delay={i * 0.1}>
                  <Link href={`/blog/${post.id}`} className="group block">
                    <article className="bg-white rounded-3xl overflow-hidden shadow-card card-hover flex flex-col md:flex-row">
                      <div className="relative md:w-1/2 aspect-[16/10] md:aspect-auto">
                        <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="p-6 md:w-1/2 flex flex-col justify-center">
                        <span className="text-brand-orange text-xs font-medium uppercase">{post.category}</span>
                        <h3 className="font-heading font-bold text-xl mt-2 mb-3 group-hover:text-brand-purple transition-colors">{post.title}</h3>
                        <p className="text-gray-500 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1"><User size={12} />{post.author}</span>
                          <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map((cat) => (
              <span key={cat} className="px-4 py-2 rounded-full bg-surface-light text-sm text-gray-600">
                {cat}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, i) => (
              <FadeIn key={post.id} delay={i * 0.05}>
                <Link href={`/blog/${post.id}`} className="group block">
                  <article className="bg-white rounded-3xl overflow-hidden shadow-card card-hover border border-gray-50 h-full">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-purple text-white text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                      </div>
                      <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-brand-purple transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-500 text-sm line-clamp-3">{post.excerpt}</p>
                    </div>
                  </article>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
