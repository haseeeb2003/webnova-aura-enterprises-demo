import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Quote,
  Sparkles,
  Tag,
} from "lucide-react";
import { getSiteContent } from "@/lib/cms/repository";
import { resolveBaseUrl } from "@/lib/seo/metadata";
import { KringleNavbar } from "@/components/layout/KringleNavbar";
import { CoralMarqueeCta } from "@/components/sections/CoralMarqueeCta";
import { BuzzyFooter } from "@/components/layout/BuzzyFooter";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export const dynamic = "force-dynamic";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

function toAbsoluteUrl(baseUrl: string, assetPathOrUrl: string): string {
  const trimmed = assetPathOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const normalizedPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${baseUrl}${normalizedPath}`;
}

function formatEditorialDate(isoDate?: string): string {
  if (!isoDate) return "";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const bundle = await getSiteContent(false);
  const baseUrl = resolveBaseUrl(bundle);
  const officialName =
    bundle.brand.officialName?.trim() || "Webnova Aura Enterprises";

  const post = bundle.blogPosts.find(
    (item) => item.slug === slug && item.status === "published"
  );

  if (!post) {
    return {
      metadataBase: new URL(baseUrl),
      title: `Article Not Found | ${officialName}`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const metaTitle = post.seoTitle?.trim() || post.title;
  const metaDescription = post.seoDescription?.trim() || post.excerpt;
  const canonicalUrl = `${baseUrl}/blog/${post.slug}`;
  const rawCover =
    post.coverImage?.trim() ||
    bundle.seo.ogImageUrl?.trim() ||
    "/og-webnova-demo.svg";
  const ogImageUrl = toAbsoluteUrl(baseUrl, rawCover);
  const faviconHref = bundle.brand.faviconUrl?.trim() || "/favicon.svg";
  const allowIndexing = Boolean(bundle.seo.allowIndexing);

  return {
    metadataBase: new URL(baseUrl),
    applicationName: officialName,
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    icons: {
      icon: faviconHref,
      shortcut: faviconHref,
      apple: faviconHref,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonicalUrl,
      siteName: officialName,
      title: metaTitle,
      description: metaDescription,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt || post.publishedAt || undefined,
      authors: [post.authorName || officialName],
      tags: post.tags && post.tags.length > 0 ? post.tags : undefined,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [ogImageUrl],
    },
    robots: allowIndexing
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
          },
        },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const bundle = await getSiteContent(false);

  const post = bundle.blogPosts.find(
    (item) => item.slug === slug && item.status === "published"
  );

  if (!post) {
    notFound();
  }

  const baseUrl = resolveBaseUrl(bundle);
  const officialName =
    bundle.brand.officialName?.trim() || "Webnova Aura Enterprises";
  const canonicalUrl = `${baseUrl}/blog/${post.slug}`;
  const rawCover =
    post.coverImage?.trim() ||
    bundle.seo.ogImageUrl?.trim() ||
    "/og-webnova-demo.svg";
  const coverAbsoluteUrl = toAbsoluteUrl(baseUrl, rawCover);

  // Truthful BlogPosting JSON-LD (zero fabricated ratings or fake claims)
  const blogPostingJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription?.trim() || post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    image: coverAbsoluteUrl,
    articleSection: post.category,
    inLanguage: "en",
    author: {
      "@type": "Organization",
      name: bundle.brand.officialName || officialName,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: officialName,
    },
  };

  if (post.tags && post.tags.length > 0) {
    blogPostingJsonLd.keywords = post.tags.join(", ");
  }

  const serializedBlogJsonLd = JSON.stringify(blogPostingJsonLd).replace(
    /</g,
    "\\u003c"
  );

  const relatedPosts = bundle.blogPosts
    .filter((item) => item.status === "published" && item.slug !== post.slug)
    .sort((a, b) => {
      const aSameCat = a.category === post.category ? 1 : 0;
      const bSameCat = b.category === post.category ? 1 : 0;
      if (aSameCat !== bSameCat) return bSameCat - aSameCat;
      if (Boolean(a.isFeatured) !== Boolean(b.isFeatured)) {
        return a.isFeatured ? -1 : 1;
      }
      return (a.orderIndex ?? 0) - (b.orderIndex ?? 0);
    })
    .slice(0, 3);

  const formattedPublished = formatEditorialDate(post.publishedAt);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedBlogJsonLd }}
      />

      <KringleNavbar brand={bundle.brand} currentPath={`/blog/${post.slug}`} />

      <main id="main-content" className="pt-24 bg-[#FAF8F4]">
        {/* Magazine Article Hero Header */}
        <header className="max-w-[1140px] mx-auto px-5 sm:px-10 pt-8 pb-10 space-y-7">
          {/* Breadcrumb: Home / Insights / [Category] */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium text-[#8C877E]"
          >
            <Link
              href="/"
              className="hover:text-[#141414] transition-colors"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/blog"
              className="hover:text-[#141414] transition-colors"
            >
              Insights
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#141414]">
              {post.category}
            </span>
          </nav>

          {/* Pastel Category Badge + Date */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              style={{ backgroundColor: post.pastelBg || "#FFE27A" }}
              className="inline-flex items-center rounded-full border border-[#141414]/15 px-4 py-1.5 text-[12.5px] font-bold text-[#141414] shadow-badge"
            >
              {post.category}
            </span>

            {formattedPublished && (
              <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#4A4640]">
                <Calendar
                  className="w-3.5 h-3.5 text-[#8C877E]"
                  aria-hidden="true"
                />
                <time dateTime={post.publishedAt}>{formattedPublished}</time>
              </span>
            )}
          </div>

          {/* Primary Single H1 Headline & Editorial Excerpt */}
          <div className="max-w-[920px] space-y-4">
            <h1 className="font-display font-bold text-[34px] sm:text-[48px] lg:text-[56px] leading-[1.05] tracking-[-0.035em] text-[#141414]">
              {post.title}
            </h1>

            <p className="text-[18px] sm:text-[21px] leading-[1.6] text-[#4A4640]">
              {post.excerpt}
            </p>
          </div>

          {/* Author Chip & Reading Time Metadata Row */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3.5 rounded-full bg-white border border-[#141414]/10 pl-2 pr-5 py-2 shadow-sm">
              {post.authorAvatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  width={42}
                  height={42}
                  className="w-[42px] h-[42px] rounded-full object-cover border border-[#141414]/12 shrink-0 bg-[#EFEDE8]"
                />
              ) : (
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: post.pastelBg || "#FFE27A" }}
                  className="w-[42px] h-[42px] rounded-full border border-[#141414]/12 inline-flex items-center justify-center text-[15px] font-bold text-[#141414] shrink-0"
                >
                  {(post.authorName || "W").charAt(0).toUpperCase()}
                </span>
              )}

              <div className="min-w-0">
                <p className="text-[14px] font-bold text-[#141414] leading-tight">
                  {post.authorName}
                </p>
                {post.authorRole && (
                  <p className="text-[12.5px] text-[#8C877E] leading-tight mt-0.5">
                    {post.authorRole}
                  </p>
                )}
              </div>

              {post.readingTime && (
                <>
                  <span
                    className="h-5 w-px bg-[#141414]/12 ml-1"
                    aria-hidden="true"
                  />
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#141414]">
                    <Clock
                      className="w-3.5 h-3.5 text-[var(--brand-accent,#FF5A36)]"
                      aria-hidden="true"
                    />
                    <span>{post.readingTime}</span>
                  </span>
                </>
              )}
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#141414] text-[#141414] hover:text-white border border-[#141414]/12 px-4 py-2.5 text-[13.5px] font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Insights</span>
            </Link>
          </div>

          {/* Large Rounded-[32px] Cover Image Frame */}
          {post.coverImage && (
            <div className="rounded-[32px] overflow-hidden bg-white border border-[#141414]/10 shadow-stage p-2.5 sm:p-3.5">
              <div className="aspect-[16/9] rounded-[24px] overflow-hidden bg-[#EFEDE8] border border-[#141414]/[0.06]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </header>

        {/* 2-Column Editorial Article Body */}
        <div className="max-w-[1140px] mx-auto px-5 sm:px-10 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left / Sticky Sidebar: Table of Contents + Owner Studio Card */}
            <aside
              aria-label="Article navigation and publishing context"
              className="lg:col-span-4 lg:sticky lg:top-28 space-y-6 order-2 lg:order-1"
            >
              {/* Sticky Table of Contents */}
              {post.sections && post.sections.length > 0 && (
                <nav
                  aria-label="Table of contents"
                  className="rounded-[28px] bg-white border border-[#141414]/10 shadow-card p-6 space-y-4"
                >
                  <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#8C877E]">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Table of Contents</span>
                  </div>

                  <ol className="space-y-2.5">
                    {post.sections.map((sec, idx) => (
                      <li key={`toc-${sec.id}`}>
                        <a
                          href={`#section-${sec.id}`}
                          className="group flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-[14px] font-medium text-[#4A4640] hover:text-[#141414] hover:bg-[#FAF8F4] transition-colors"
                        >
                          <span className="tnum mt-0.5 inline-flex items-center justify-center rounded-md bg-[#FAF8F4] group-hover:bg-[var(--brand-accent,#FF5A36)] group-hover:text-white border border-[#141414]/10 px-1.5 py-0.5 text-[11px] font-bold text-[#141414] transition-colors shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="leading-[1.4]">{sec.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* "Published via Webnova Owner Studio" Provenance Card */}
              <div className="rounded-[28px] bg-white border border-[#141414]/10 shadow-card p-6 space-y-4">
                <span
                  style={{ backgroundColor: post.pastelBg || "#FFE27A" }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 px-3 py-1 text-[11.5px] font-bold text-[#141414]"
                >
                  <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Published via Webnova Owner Studio</span>
                </span>

                <p className="text-[14px] leading-[1.6] text-[#4A4640]">
                  Every article headline, structured section, callout box, key
                  takeaway, and server-rendered SEO tag on this page is managed
                  directly through the authenticated Owner Control Panel.
                </p>

                <div className="pt-2 flex flex-col gap-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-[#141414] hover:bg-[var(--brand-accent,#FF5A36)] text-white px-4 py-2.5 text-[13.5px] font-semibold transition-colors"
                  >
                    Scope a Similar Platform →
                  </Link>
                  <Link
                    href="/admin"
                    className="inline-flex items-center justify-center rounded-full bg-[#FAF8F4] hover:bg-[#EFEDE8] text-[#141414] border border-[#141414]/12 px-4 py-2 text-[13px] font-semibold transition-colors"
                  >
                    Inspect Owner Studio (/admin)
                  </Link>
                </div>
              </div>
            </aside>

            {/* Main Reading Column */}
            <article className="lg:col-span-8 min-w-0 bg-white rounded-[32px] border border-[#141414]/10 shadow-card p-6 sm:p-10 lg:p-12 space-y-10 order-1 lg:order-2">
              {/* Pastel Key Takeaways Summary Box */}
              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <section
                  id="key-takeaways"
                  aria-labelledby="key-takeaways-heading"
                  style={{ backgroundColor: post.pastelBg || "#FFE27A" }}
                  className="rounded-[24px] border border-[#141414]/15 p-6 sm:p-7 space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#141414] text-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em]">
                      Executive Summary
                    </span>
                    <h2
                      id="key-takeaways-heading"
                      className="font-display font-bold text-[20px] sm:text-[22px] tracking-[-0.025em] text-[#141414]"
                    >
                      Key Takeaways
                    </h2>
                  </div>

                  <ul className="space-y-3">
                    {post.keyTakeaways.map((takeaway, idx) => (
                      <li
                        key={`takeaway-${idx}`}
                        className="flex items-start gap-3 text-[15px] sm:text-[15.5px] leading-[1.6] text-[#141414] font-medium"
                      >
                        <span
                          className="mt-1 w-5 h-5 rounded-full bg-[#141414] text-white inline-flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Structured Article Sections */}
              <div className="space-y-11">
                {(post.sections ?? []).map((sec) => {
                  const paragraphs = (sec.body || "")
                    .split(/\n\n+/)
                    .map((para) => para.trim())
                    .filter(Boolean);

                  return (
                    <section
                      key={sec.id}
                      aria-labelledby={`section-${sec.id}`}
                      className="scroll-mt-28 space-y-5"
                    >
                      <h2
                        id={`section-${sec.id}`}
                        className="scroll-mt-28 font-display font-bold text-[24px] sm:text-[30px] leading-[1.16] tracking-[-0.03em] text-[#141414]"
                      >
                        {sec.heading}
                      </h2>

                      <div className="space-y-4">
                        {paragraphs.map((paragraph, pIdx) => (
                          <p
                            key={`${sec.id}-p-${pIdx}`}
                            className="text-[16.5px] sm:text-[17.5px] leading-[1.78] text-[#2C2925]"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {/* Optional Coral / Pastel Callout Quote Box */}
                      {sec.callout?.trim() && (
                        <blockquote className="rounded-[22px] bg-[#FFFCF3] border border-[#141414]/12 border-l-4 border-l-[var(--brand-accent,#FF5A36)] p-5 sm:p-6 flex items-start gap-3.5">
                          <span
                            className="mt-0.5 w-8 h-8 rounded-full bg-[var(--brand-accent,#FF5A36)]/12 text-[var(--brand-accent,#FF5A36)] inline-flex items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            <Quote className="w-4 h-4" />
                          </span>
                          <p className="font-serif italic text-[17px] sm:text-[18.5px] leading-[1.6] text-[#141414]">
                            {sec.callout}
                          </p>
                        </blockquote>
                      )}

                      {/* Optional Section Image Rounded Frame */}
                      {sec.image?.trim() && (
                        <figure className="rounded-[24px] overflow-hidden border border-[#141414]/10 bg-[#FAF8F4] p-2.5 shadow-sm">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={sec.image}
                            alt={sec.heading}
                            className="w-full h-auto max-h-[420px] object-cover rounded-[18px]"
                            loading="lazy"
                          />
                        </figure>
                      )}
                    </section>
                  );
                })}
              </div>

              {/* Bottom Tag Pills */}
              {post.tags && post.tags.length > 0 && (
                <footer className="pt-8 border-t border-[#141414]/10 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#8C877E] mr-1">
                    <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Topics:</span>
                  </span>
                  {post.tags.map((tag, idx) => (
                    <span
                      key={`article-tag-${idx}`}
                      className="inline-flex items-center rounded-full bg-[#FAF8F4] border border-[#141414]/12 px-3.5 py-1 text-[12.5px] font-semibold text-[#141414]"
                    >
                      {tag}
                    </span>
                  ))}
                </footer>
              )}
            </article>
          </div>
        </div>

        {/* Bottom "Continue Reading" Related Posts Grid */}
        {relatedPosts.length > 0 && (
          <section
            aria-labelledby="continue-reading-heading"
            className="max-w-[1140px] mx-auto px-5 sm:px-10 pb-16 space-y-8"
          >
            <div className="pt-10 border-t border-[#141414]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#8C877E]">
                  More from the Journal
                </p>
                <h2
                  id="continue-reading-heading"
                  className="mt-1.5 font-display font-bold text-[28px] sm:text-[38px] leading-[1.08] tracking-[-0.03em] text-[#141414]"
                >
                  Continue Reading
                </h2>
              </div>

              <RollingPillButton
                label="View All Articles"
                href="/blog"
                variant="dark"
                showTail
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/blog/${rel.slug}`}
                  className="bg-white rounded-[28px] p-3 border border-[#141414]/10 shadow-card group flex flex-col justify-between hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 transition-all duration-300 h-full"
                >
                  <div>
                    <div className="aspect-[16/10] rounded-[20px] overflow-hidden relative bg-[#EFEDE8] border border-[#141414]/[0.06]">
                      {rel.coverImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={rel.coverImage}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-[1.06] motion-reduce:group-hover:scale-100 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          style={{
                            backgroundColor: rel.pastelBg || "#FFE27A",
                          }}
                          className="w-full h-full flex items-center justify-center p-6"
                        >
                          <span className="font-display font-bold text-[18px] text-[#141414]/75 text-center">
                            {rel.category}
                          </span>
                        </div>
                      )}

                      <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                        <span
                          style={{
                            backgroundColor: rel.pastelBg || "#FFE27A",
                          }}
                          className="inline-flex items-center rounded-full border border-[#141414]/15 px-3 py-1 text-[11.5px] font-bold leading-none text-[#141414] shadow-badge"
                        >
                          {rel.category}
                        </span>

                        {rel.readingTime && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#141414]/85 backdrop-blur-md text-white px-2.5 py-1 text-[11px] font-semibold leading-none">
                            <Clock
                              className="w-3 h-3 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{rel.readingTime}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="px-3 pt-5 pb-3">
                      <h3 className="font-display font-bold text-[20px] leading-[1.18] tracking-[-0.025em] text-[#141414] group-hover:text-[var(--brand-accent,#FF5A36)] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.58] text-[#4A4640] line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-3 pb-3 pt-2">
                    <div className="pt-3 border-t border-[#141414]/10 flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold text-[#4A4640] truncate">
                        {rel.authorName}
                      </span>
                      <span className="text-[13px] font-bold text-[#141414] group-hover:text-[var(--brand-accent,#FF5A36)] transition-colors shrink-0">
                        Read Article →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <CoralMarqueeCta
          pages={bundle.pages}
          contact={bundle.contact}
          portfolio={bundle.portfolio}
        />
      </main>

      <BuzzyFooter
        brand={bundle.brand}
        pages={bundle.pages}
        contact={bundle.contact}
      />
    </>
  );
}
