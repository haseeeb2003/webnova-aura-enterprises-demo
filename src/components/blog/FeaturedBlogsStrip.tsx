"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Clock } from "lucide-react";
import type { BlogPostItem, PageContent } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface FeaturedBlogsStripProps {
  pages: PageContent;
  posts: BlogPostItem[];
  limit?: number;
  headingOverride?: string;
}

export function FeaturedBlogsStrip({
  pages,
  posts,
  limit,
  headingOverride,
}: FeaturedBlogsStripProps) {
  const prefersReducedMotion = useReducedMotion();

  const featuredPosts = [...(posts ?? [])]
    .filter((post) => post.status === "published")
    .sort((a, b) => {
      if (Boolean(a.isFeatured) !== Boolean(b.isFeatured)) {
        return a.isFeatured ? -1 : 1;
      }
      return (a.orderIndex ?? 0) - (b.orderIndex ?? 0);
    })
    .slice(0, limit ?? 3);

  if (featuredPosts.length === 0) {
    return null;
  }

  return (
    <section
      id="insights"
      aria-labelledby="featured-blogs-heading"
      className="bg-[#FAF8F4] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto py-16 lg:py-24 px-5 sm:px-10">
        {/* Top Editorial Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[690px]"
          >
            <SpeechBadge
              label={pages.blogBadge || "Studio Insights & Journal"}
              bg="#FFE27A"
            />
            <h2
              id="featured-blogs-heading"
              className="mt-5 font-display font-bold text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.04] tracking-[-0.035em] text-[#141414]"
            >
              {headingOverride || pages.blogHeading}
            </h2>
            {pages.blogSubtitle && (
              <p className="mt-3.5 text-[16px] leading-[1.65] text-[#4A4640] max-w-[620px]">
                {pages.blogSubtitle}
              </p>
            )}
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <RollingPillButton
              label="View All Articles"
              href="/blog"
              variant="dark"
              showTail
            />
          </motion.div>
        </div>

        {/* 3-Column Responsive Editorial Card Grid */}
        <div className="mt-11 grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="bg-white rounded-[28px] p-3 border border-[#141414]/10 shadow-card group flex flex-col justify-between hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 transition-all duration-300 h-full"
              >
                <div>
                  {/* Cover Visual */}
                  <div className="aspect-[16/10] rounded-[20px] overflow-hidden relative bg-[#EFEDE8] border border-[#141414]/[0.06]">
                    {post.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-[1.06] motion-reduce:group-hover:scale-100 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        style={{ backgroundColor: post.pastelBg || "#FFE27A" }}
                        className="w-full h-full flex items-center justify-center p-6"
                      >
                        <span className="font-display font-bold text-[18px] text-[#141414]/75 text-center">
                          {post.category}
                        </span>
                      </div>
                    )}

                    {/* Overlay Pastel Category Pill & Reading Time Chip */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span
                        style={{ backgroundColor: post.pastelBg || "#FFE27A" }}
                        className="inline-flex items-center rounded-full border border-[#141414]/15 px-3 py-1 text-[11.5px] font-bold leading-none text-[#141414] shadow-badge"
                      >
                        {post.category}
                      </span>

                      {post.readingTime && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#141414]/85 backdrop-blur-md text-white px-2.5 py-1 text-[11px] font-semibold leading-none">
                          <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{post.readingTime}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body Copy */}
                  <div className="px-3 pt-5 pb-3">
                    <h3 className="font-display font-bold text-[21px] leading-[1.18] tracking-[-0.025em] text-[#141414] group-hover:text-[var(--brand-accent,#FF5A36)] transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4A4640] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Bottom Author Row */}
                <div className="px-3 pb-3 pt-2">
                  <div className="pt-3.5 border-t border-[#141414]/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {post.authorAvatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={post.authorAvatar}
                          alt={post.authorName}
                          width={32}
                          height={32}
                          className="w-8 h-8 rounded-full object-cover border border-[#141414]/12 shrink-0 bg-[#EFEDE8]"
                          loading="lazy"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: post.pastelBg || "#FFE27A" }}
                          className="w-8 h-8 rounded-full border border-[#141414]/12 inline-flex items-center justify-center text-[12px] font-bold text-[#141414] shrink-0"
                        >
                          {(post.authorName || "W").charAt(0).toUpperCase()}
                        </span>
                      )}
                      <span className="text-[13px] font-semibold text-[#141414] truncate">
                        {post.authorName}
                      </span>
                    </div>

                    <span className="text-[13px] font-bold text-[#141414] group-hover:text-[var(--brand-accent,#FF5A36)] transition-colors whitespace-nowrap shrink-0">
                      Read Article →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedBlogsStrip;
