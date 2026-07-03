"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BLOG_POSTS } from "@/lib/data";

export function BlogSection() {
  const posts = BLOG_POSTS.slice(0, 3);

  return (
    <section id="blog" className="section-padding relative">
      <div className="container-custom">
        <SectionHeader
          label="Blog"
          title={
            <>
              Latest <span className="gradient-text">Health Articles</span>
            </>
          }
          description="Expert tips, nutrition advice, and supplement guides from our team."
        />

        <StaggerContainer className="grid md:grid-cols-3 gap-7">
          {posts.map((post, i) => (
            <StaggerItem key={post.id}>
              <Link href={`/blog/${post.id}`} className="group block h-full">
                <article className="card-premium card-hover h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-brand-orange text-white text-[11px] font-bold uppercase tracking-wide">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-3 font-medium">
                      <span>{post.author}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300" />
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-lg mb-3 group-hover:text-brand-purple transition-colors line-clamp-2 leading-snug flex-1">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-brand-purple text-sm font-semibold mt-4 group-hover:gap-2 transition-all">
                      Read More <ArrowRight size={14} />
                    </span>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="text-center mt-14">
          <Link href="/blog" className="btn-primary group">
            Read All Articles
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
