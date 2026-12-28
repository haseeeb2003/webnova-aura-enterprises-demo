"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Check, Clock, Search, Sparkles, X } from "lucide-react";
import type { BlogPostItem, PageContent } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";

export interface BlogHubClientProps {
  pages: PageContent;
  posts: BlogPostItem[];
}

function formatPublishDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function BlogHubClient({ pages, posts }: BlogHubClientProps) {
  const prefersReducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const publishedPosts = useMemo(
    () =>
      [...(posts ?? [])]
        .filter((post) => post.status === "published")
        .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0)),
    [posts]
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        publishedPosts
          .map((post) => post.category?.trim())
          .filter((cat): cat is string => Boolean(cat))
      )
    );
    return ["All", ...unique];
  }, [publishedPosts]);

  const spotlightPost = useMemo(() => {
    if (publishedPosts.length === 0) return null;
    return publishedPosts.find((post) => post.isFeatured) ?? publishedPosts[0];
  }, [publishedPosts]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltering = activeCategory !== "All" || normalizedQuery.length > 0;

  const filteredPosts = useMemo(() => {
    return publishedPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category?.trim() === activeCategory;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;

      const searchableBlob = [
        post.title,
        post.excerpt,
        post.category,
        post.authorName,
        ...(post.tags ?? []),
        ...(post.keyTakeaways ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableBlob.includes(normalizedQuery);
    });
  }, [publishedPosts, activeCategory, normalizedQuery]);

  // When unfiltered and multiple posts exist, reserve the top featured post for the Cover Story Spotlight
  // so the 3-column grid below shows clean, non-duplicated editorial articles.
  const gridPosts = useMemo(() => {
    if (isFiltering || !spotlightPost || publishedPosts.length <= 1) {
      return filteredPosts;
    }
    return filteredPosts.filter((post) => post.id !== spotlightPost.id);
  }, [filteredPosts, isFiltering, spotlightPost, publishedPosts.length]);

  const handleResetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <section
      aria-labelledby="blog-hub-heading"
      className="bg-[#FAF8F4] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 pt-8 pb-20 space-y-14">
        {/* Editorial Magazine Header + Filter & Search Bar */}
        <div className="space-y-8">
          <div className="max-w-[780px]">
            <SpeechBadge
              label={pages.blogBadge || "Studio Insights & Journal"}
              bg="#FFE27A"
            />
            <h1
              id="blog-hub-heading"
              className="mt-5 font-display font-bold text-[36px] sm:text-[52px] lg:text-[58px] leading-[1.03] tracking-[-0.035em] text-[#141414]"
            >
              {pages.blogHeading}
            </h1>
            {pages.blogSubtitle && (
              <p className="mt-4 text-[16.5px] sm:text-[18px] leading-[1.65] text-[#4A4640] max-w-[680px]">
                {pages.blogSubtitle}
              </p>
            )}
          </div>

          {/* Category Filter Pills + Instant Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-[#141414]/10">
            <div
              role="group"
              aria-label="Filter articles by category"
              className="flex flex-wrap items-center gap-2 pt-3 lg:pt-2"
            >
              {categories.map((category) => {
                const active = activeCategory === category;
                const count =
                  category === "All"
                    ? publishedPosts.length
                    : publishedPosts.filter(
                        (p) => p.category?.trim() === category
                      ).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition-all duration-200 ${
                      active
                        ? "bg-[#141414] text-white shadow-badge"
                        : "bg-white text-[#141414] border border-[#141414]/12 hover:border-[#141414]/35"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`tnum inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#FAF8F4] text-[#4A4640]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Instant Search Box */}
            <div className="relative w-full lg:w-[340px] pt-1 lg:pt-2">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 mt-0.5 lg:mt-1 w-4 h-4 text-[#8C877E]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, topics, or tags..."
                aria-label="Search articles"
                className="w-full rounded-full bg-white border border-[#141414]/15 pl-11 pr-10 py-2.5 text-[14px] text-[#141414] placeholder:text-[#8C877E] shadow-sm focus:border-[#141414] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 lg:mt-1 w-6 h-6 rounded-full bg-[#FAF8F4] hover:bg-[#141414] text-[#4A4640] hover:text-white inline-flex items-center justify-center transition-colors"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Empty Published State */}
        {publishedPosts.length === 0 ? (
          <div className="rounded-[32px] bg-white border border-[#141414]/10 shadow-card p-10 sm:p-14 text-center space-y-3">
            <p className="font-display font-bold text-[24px] text-[#141414]">
              No published articles are live yet.
            </p>
            <p className="text-[15px] text-[#4A4640] max-w-[480px] mx-auto">
              Open the Webnova Owner Publishing Studio in{" "}
              <Link
                href="/admin"
                className="font-semibold text-[var(--brand-accent,#FF5A36)] underline underline-offset-4"
              >
                /admin
              </Link>{" "}
              to publish your first insight article.
            </p>
          </div>
        ) : (
          <>
            {/* Featured Cover Story Spotlight (2-Column Editorial Feature Card) */}
            {spotlightPost && !isFiltering && (
              <motion.article
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/blog/${spotlightPost.slug}`}
                  className="group block rounded-[34px] bg-white border border-[#141414]/10 shadow-stage p-4 sm:p-6 lg:p-7 hover:-translate-y-1 motion-reduce:hover:translate-y-0 transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-center">
                    {/* Left Cover Artwork */}
                    <div className="lg:col-span-6">
                      <div className="aspect-[16/10] lg:aspect-[16/11] rounded-[24px] overflow-hidden relative bg-[#EFEDE8] border border-[#141414]/[0.08]">
                        {spotlightPost.coverImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={spotlightPost.coverImage}
                            alt={spotlightPost.title}
                            className="w-full h-full object-cover group-hover:scale-[1.04] motion-reduce:group-hover:scale-100 transition-transform duration-500"
                          />
                        ) : (
                          <div
                            style={{
                              backgroundColor:
                                spotlightPost.pastelBg || "#FFE27A",
                            }}
                            className="w-full h-full flex items-center justify-center p-8"
                          >
                            <span className="font-display font-bold text-[22px] text-[#141414]">
                              {spotlightPost.category}
                            </span>
                          </div>
                        )}

                        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2 pointer-events-none">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#FFE27A] px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.01em] shadow-badge">
                            <Sparkles
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Cover Story</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Editorial Copy */}
                    <div className="lg:col-span-6 px-2 sm:px-3 py-1 space-y-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          style={{
                            backgroundColor:
                              spotlightPost.pastelBg || "#FFE27A",
                          }}
                          className="inline-flex items-center rounded-full border border-[#141414]/15 px-3.5 py-1 text-[12px] font-bold text-[#141414]"
                        >
                          {spotlightPost.category}
                        </span>

                        {spotlightPost.readingTime && (
                          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4A4640]">
                            <Clock
                              className="w-3.5 h-3.5 text-[#8C877E]"
                              aria-hidden="true"
                            />
                            <span>{spotlightPost.readingTime}</span>
                          </span>
                        )}

                        {spotlightPost.publishedAt && (
                          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#8C877E]">
                            <span aria-hidden="true">·</span>
                            <span>
                              {formatPublishDate(spotlightPost.publishedAt)}
                            </span>
                          </span>
                        )}
                      </div>

                      <h2 className="font-display font-bold text-[26px] sm:text-[34px] leading-[1.12] tracking-[-0.03em] text-[#141414] group-hover:text-[var(--brand-accent,#FF5A36)] transition-colors">
                        {spotlightPost.title}
                      </h2>

                      <p className="text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#4A4640]">
                        {spotlightPost.excerpt}
                      </p>

                      {/* Key Takeaway Preview Box */}
                      {spotlightPost.keyTakeaways &&
                        spotlightPost.keyTakeaways.length > 0 && (
                          <div className="rounded-[20px] bg-[#FAF8F4] border border-[#141414]/10 p-4 flex items-start gap-3">
                            <span
                              style={{
                                backgroundColor:
                                  spotlightPost.pastelBg || "#FFE27A",
                              }}
                              className="mt-0.5 w-5 h-5 rounded-full border border-[#141414]/15 inline-flex items-center justify-center shrink-0 text-[#141414]"
                              aria-hidden="true"
                            >
                              <Check className="w-3 h-3 stroke-[2.75]" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#8C877E]">
                                Key Takeaway Preview
                              </p>
                              <p className="mt-1 text-[13.5px] leading-[1.55] text-[#141414] font-medium">
                                {spotlightPost.keyTakeaways[0]}
                              </p>
                            </div>
                          </div>
                        )}

                      {/* Author & Read Full Article CTA */}
                      <div className="pt-4 border-t border-[#141414]/10 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          {spotlightPost.authorAvatar ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={spotlightPost.authorAvatar}
                              alt={spotlightPost.authorName}
                              width={38}
                              height={38}
                              className="w-[38px] h-[38px] rounded-full object-cover border border-[#141414]/12 shrink-0 bg-[#EFEDE8]"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              style={{
                                backgroundColor:
                                  spotlightPost.pastelBg || "#FFE27A",
                              }}
                              className="w-[38px] h-[38px] rounded-full border border-[#141414]/12 inline-flex items-center justify-center text-[13px] font-bold text-[#141414] shrink-0"
                            >
                              {(spotlightPost.authorName || "W")
                                .charAt(0)
                                .toUpperCase()}
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-bold text-[#141414] truncate">
                              {spotlightPost.authorName}
                            </p>
                            {spotlightPost.authorRole && (
                              <p className="text-[12px] text-[#8C877E] truncate">
                                {spotlightPost.authorRole}
                              </p>
                            )}
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] group-hover:bg-[var(--brand-accent,#FF5A36)] text-white px-5 py-2.5 text-[13.5px] font-semibold transition-colors shrink-0">
                          <span>Read Full Article →</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            )}

            {/* 3-Column Filtered Article Grid or Empty-Search Reset State */}
            {filteredPosts.length === 0 ? (
              <div
                role="status"
                className="rounded-[30px] bg-white border border-[#141414]/10 shadow-card p-10 sm:p-14 text-center space-y-4"
              >
                <p className="font-display font-bold text-[22px] sm:text-[26px] text-[#141414]">
                  No articles match your current filter or search.
                </p>
                <p className="text-[15px] text-[#4A4640] max-w-[460px] mx-auto">
                  Try clearing your search query or switching back to all
                  editorial categories.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141414] hover:bg-[var(--brand-accent,#FF5A36)] text-white px-6 py-3 text-[14px] font-semibold transition-colors"
                  >
                    <span>Reset Filters &amp; Search</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {isFiltering && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[14px] font-semibold text-[#4A4640]">
                      Showing{" "}
                      <span className="text-[#141414] font-bold">
                        {filteredPosts.length}
                      </span>{" "}
                      {filteredPosts.length === 1 ? "article" : "articles"}
                      {activeCategory !== "All" ? ` in “${activeCategory}”` : ""}
                      {searchQuery.trim()
                        ? ` matching “${searchQuery.trim()}”`
                        : ""}
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="text-[13.5px] font-bold text-[var(--brand-accent,#FF5A36)] hover:underline"
                    >
                      Clear filters
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {gridPosts.map((post, idx) => (
                    <motion.article
                      key={post.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 20 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: prefersReducedMotion ? 0 : idx * 0.05,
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
                                style={{
                                  backgroundColor: post.pastelBg || "#FFE27A",
                                }}
                                className="w-full h-full flex items-center justify-center p-6"
                              >
                                <span className="font-display font-bold text-[18px] text-[#141414]/75 text-center">
                                  {post.category}
                                </span>
                              </div>
                            )}

                            <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                              <span
                                style={{
                                  backgroundColor: post.pastelBg || "#FFE27A",
                                }}
                                className="inline-flex items-center rounded-full border border-[#141414]/15 px-3 py-1 text-[11.5px] font-bold leading-none text-[#141414] shadow-badge"
                              >
                                {post.category}
                              </span>

                              {post.readingTime && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#141414]/85 backdrop-blur-md text-white px-2.5 py-1 text-[11px] font-semibold leading-none">
                                  <Clock
                                    className="w-3 h-3 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span>{post.readingTime}</span>
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="px-3 pt-5 pb-3 space-y-3">
                            {post.publishedAt && (
                              <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#8C877E]">
                                <Calendar
                                  className="w-3.5 h-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>
                                  {formatPublishDate(post.publishedAt)}
                                </span>
                              </div>
                            )}

                            <h3 className="font-display font-bold text-[21px] leading-[1.18] tracking-[-0.025em] text-[#141414] group-hover:text-[var(--brand-accent,#FF5A36)] transition-colors">
                              {post.title}
                            </h3>

                            <p className="text-[14.5px] leading-[1.6] text-[#4A4640] line-clamp-3">
                              {post.excerpt}
                            </p>

                            {/* Tag Pills */}
                            {post.tags && post.tags.length > 0 && (
                              <div className="pt-1 flex flex-wrap gap-1.5">
                                {post.tags.slice(0, 3).map((tag, tIdx) => (
                                  <span
                                    key={`${post.id}-tag-${tIdx}`}
                                    className="inline-flex items-center rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#4A4640]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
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
                                  style={{
                                    backgroundColor: post.pastelBg || "#FFE27A",
                                  }}
                                  className="w-8 h-8 rounded-full border border-[#141414]/12 inline-flex items-center justify-center text-[12px] font-bold text-[#141414] shrink-0"
                                >
                                  {(post.authorName || "W")
                                    .charAt(0)
                                    .toUpperCase()}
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
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default BlogHubClient;
