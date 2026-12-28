"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type {
  BlogArticleSection,
  BlogPostItem,
  BlogPostStatus,
  PastelSurface,
} from "@/types/cms";
import { STUDIO_MEDIA_GALLERY } from "@/lib/cms/default-seed";

export interface BlogPublisherTabProps {
  posts: BlogPostItem[];
  onSavePosts: (nextPosts: BlogPostItem[]) => Promise<void>;
  isSaving: boolean;
  onUploadImage: (file: File) => Promise<string | null>;
  autoOpenNewTrigger?: number;
}

type BlogFilterMode = "all" | "published" | "draft" | "featured";
type ComposerStep = 1 | 2 | 3;

const PASTEL_THEMES: { value: PastelSurface; label: string }[] = [
  { value: "#FFE27A", label: "Warm Yellow" },
  { value: "#CFE3FF", label: "Sky Blue" },
  { value: "#FFD0E4", label: "Blush Pink" },
  { value: "#CDEFD9", label: "Fresh Mint" },
];

const CATEGORY_PRESETS = [
  "Web Architecture",
  "Conversion UX",
  "Technical SEO",
  "Storefront UX",
  "Owner Operations",
  "Design Systems",
];

const AUTHOR_AVATAR_PRESETS = [
  { label: "Persona 01", url: "/images/avatars/persona-01.webp" },
  { label: "Persona 02", url: "/images/avatars/persona-02.webp" },
  { label: "Persona 03", url: "/images/avatars/persona-03.webp" },
];

function slugifyTitle(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `article-${Date.now()}`
  );
}

function normalizeBlogOrder(items: BlogPostItem[]): BlogPostItem[] {
  return items.map((post, idx) => ({
    ...post,
    orderIndex: idx + 1,
  }));
}

function computeReadingStats(
  title: string,
  excerpt: string,
  takeaways: string[],
  sections: BlogArticleSection[]
): { words: number; label: string } {
  const chunks = [
    title,
    excerpt,
    ...takeaways,
    ...sections.flatMap((sec) => [sec.heading, sec.body, sec.callout || ""]),
  ];
  const combined = chunks.join(" ").trim();
  const words = combined ? combined.split(/\s+/).filter(Boolean).length : 0;
  const minutes = Math.max(1, Math.round(words / 200));
  return {
    words,
    label: `${minutes} min read`,
  };
}

function formatShortDate(iso: string | undefined): string {
  if (!iso) return "Just now";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogPublisherTab({
  posts,
  onSavePosts,
  isSaving,
  onUploadImage,
  autoOpenNewTrigger = 0,
}: BlogPublisherTabProps) {
  const [filterMode, setFilterMode] = useState<BlogFilterMode>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Composer Drawer State
  const [composerOpen, setComposerOpen] = useState(false);
  const [composerStep, setComposerStep] = useState<ComposerStep>(1);
  const [isNewPost, setIsNewPost] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [draft, setDraft] = useState<BlogPostItem | null>(null);
  const [tagsInput, setTagsInput] = useState("");
  const [composerError, setComposerError] = useState<string | null>(null);
  const [openSectionGalleryId, setOpenSectionGalleryId] = useState<
    string | null
  >(null);

  // Upload indicators
  const coverFileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [uploadingSectionId, setUploadingSectionId] = useState<string | null>(
    null
  );

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState<BlogPostItem | null>(null);

  const counts = useMemo(() => {
    const published = posts.filter((p) => p.status === "published").length;
    const drafts = posts.filter((p) => p.status === "draft").length;
    const featured = posts.filter((p) => p.isFeatured).length;
    return {
      all: posts.length,
      published,
      drafts,
      featured,
    };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (filterMode === "published" && post.status !== "published") {
        return false;
      }
      if (filterMode === "draft" && post.status !== "draft") {
        return false;
      }
      if (filterMode === "featured" && !post.isFeatured) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, filterMode, searchQuery]);

  function openNewArticleComposer() {
    const nowIso = new Date().toISOString();
    const fresh: BlogPostItem = {
      id: `blog-${Date.now()}`,
      slug: "",
      orderIndex: 1,
      status: "draft",
      isFeatured: false,
      title: "",
      excerpt: "",
      category: "Web Architecture",
      pastelBg: PASTEL_THEMES[posts.length % PASTEL_THEMES.length]!.value,
      coverImage: STUDIO_MEDIA_GALLERY[10]?.url || STUDIO_MEDIA_GALLERY[0]!.url,
      authorName: "Webnova Editorial Studio",
      authorRole: "Studio Engineering Brief",
      authorAvatar: "/images/avatars/persona-02.webp",
      readingTime: "1 min read",
      publishedAt: nowIso,
      updatedAt: nowIso,
      tags: ["Web Engineering", "Owner CMS"],
      keyTakeaways: [
        "Clear visual hierarchy helps visitors understand your core offer within ten seconds.",
        "Structured owner dashboards make routine content updates effortless without code tickets.",
      ],
      sections: [
        {
          id: `sec-${Date.now()}-1`,
          heading: "Start With Clear Structure & Outcomes",
          body: "Write clean paragraphs here. Separate paragraphs with a blank line so readers on mobile and desktop can scan comfortably.",
          callout: "",
          image: "",
        },
      ],
      seoTitle: "",
      seoDescription: "",
    };

    setDraft(fresh);
    setTagsInput(fresh.tags.join(", "));
    setIsNewPost(true);
    setSlugTouched(false);
    setComposerStep(1);
    setComposerError(null);
    setOpenSectionGalleryId(null);
    setComposerOpen(true);
  }

  function openEditArticleComposer(post: BlogPostItem) {
    const cloned: BlogPostItem = {
      ...post,
      tags: [...post.tags],
      keyTakeaways:
        post.keyTakeaways.length > 0 ? [...post.keyTakeaways] : [""],
      sections:
        post.sections.length > 0
          ? post.sections.map((s) => ({ ...s }))
          : [
              {
                id: `sec-${Date.now()}-1`,
                heading: "Introduction",
                body: "",
                callout: "",
                image: "",
              },
            ],
    };
    setDraft(cloned);
    setTagsInput(cloned.tags.join(", "));
    setIsNewPost(false);
    setSlugTouched(true);
    setComposerStep(1);
    setComposerError(null);
    setOpenSectionGalleryId(null);
    setComposerOpen(true);
  }

  // Trigger from Overview 1-click launcher
  const lastTriggerRef = useRef<number>(autoOpenNewTrigger);
  useEffect(() => {
    if (autoOpenNewTrigger > 0 && autoOpenNewTrigger !== lastTriggerRef.current) {
      lastTriggerRef.current = autoOpenNewTrigger;
      openNewArticleComposer();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoOpenNewTrigger]);

  // Escape key closes composer or delete modal
  useEffect(() => {
    if (!composerOpen && !deleteTarget) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !isSaving) {
        if (deleteTarget) {
          setDeleteTarget(null);
        } else if (composerOpen) {
          setComposerOpen(false);
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [composerOpen, deleteTarget, isSaving]);

  const readingStats = useMemo(() => {
    if (!draft) return { words: 0, label: "1 min read" };
    return computeReadingStats(
      draft.title,
      draft.excerpt,
      draft.keyTakeaways,
      draft.sections
    );
  }, [draft]);

  /* ------------------------------------------------------------------------ */
  /* Instant Card Actions                                                     */
  /* ------------------------------------------------------------------------ */

  async function handleToggleStatus(post: BlogPostItem) {
    const nextStatus: BlogPostStatus =
      post.status === "published" ? "draft" : "published";
    const nowIso = new Date().toISOString();
    const nextList = posts.map((item) =>
      item.id === post.id
        ? {
            ...item,
            status: nextStatus,
            publishedAt:
              nextStatus === "published" && item.status === "draft"
                ? nowIso
                : item.publishedAt || nowIso,
            updatedAt: nowIso,
          }
        : item
    );
    await onSavePosts(normalizeBlogOrder(nextList));
  }

  async function handleToggleFeatured(post: BlogPostItem) {
    const nowIso = new Date().toISOString();
    const nextList = posts.map((item) =>
      item.id === post.id
        ? {
            ...item,
            isFeatured: !item.isFeatured,
            updatedAt: nowIso,
          }
        : item
    );
    await onSavePosts(normalizeBlogOrder(nextList));
  }

  async function handleDuplicatePost(post: BlogPostItem) {
    const nowIso = new Date().toISOString();
    const suffix = String(Date.now()).slice(-4);
    const duplicated: BlogPostItem = {
      ...post,
      id: `blog-${Date.now()}`,
      slug: `${post.slug}-copy-${suffix}`,
      status: "draft",
      isFeatured: false,
      title: `${post.title} (Copy)`,
      publishedAt: nowIso,
      updatedAt: nowIso,
      tags: [...post.tags],
      keyTakeaways: [...post.keyTakeaways],
      sections: post.sections.map((sec, idx) => ({
        ...sec,
        id: `sec-${Date.now()}-${idx + 1}`,
      })),
    };
    const nextList = normalizeBlogOrder([duplicated, ...posts]);
    await onSavePosts(nextList);
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    const nextList = normalizeBlogOrder(
      posts.filter((item) => item.id !== deleteTarget.id)
    );
    setDeleteTarget(null);
    await onSavePosts(nextList);
  }

  /* ------------------------------------------------------------------------ */
  /* Composer Field Helpers                                                   */
  /* ------------------------------------------------------------------------ */

  function handleTitleChange(nextTitle: string) {
    if (!draft) return;
    setDraft({
      ...draft,
      title: nextTitle,
      slug:
        isNewPost && !slugTouched
          ? slugifyTitle(nextTitle)
          : draft.slug,
    });
  }

  async function handleCoverFileChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setIsUploadingCover(true);
    try {
      const uploadedUrl = await onUploadImage(file);
      if (uploadedUrl) {
        setDraft((prev) =>
          prev ? { ...prev, coverImage: uploadedUrl } : prev
        );
      }
    } finally {
      setIsUploadingCover(false);
      if (coverFileInputRef.current) {
        coverFileInputRef.current.value = "";
      }
    }
  }

  async function handleSectionImageUpload(
    sectionId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setUploadingSectionId(sectionId);
    try {
      const uploadedUrl = await onUploadImage(file);
      if (uploadedUrl) {
        setDraft((prev) =>
          prev
            ? {
                ...prev,
                sections: prev.sections.map((s) =>
                  s.id === sectionId ? { ...s, image: uploadedUrl } : s
                ),
              }
            : prev
        );
      }
    } finally {
      setUploadingSectionId(null);
      e.target.value = "";
    }
  }

  function updateSection(
    sectionId: string,
    patch: Partial<BlogArticleSection>
  ) {
    setDraft((prev) =>
      prev
        ? {
            ...prev,
            sections: prev.sections.map((sec) =>
              sec.id === sectionId ? { ...sec, ...patch } : sec
            ),
          }
        : prev
    );
  }

  function addSection() {
    setDraft((prev) => {
      if (!prev) return prev;
      const newSec: BlogArticleSection = {
        id: `sec-${Date.now()}-${prev.sections.length + 1}`,
        heading: `Section ${prev.sections.length + 1} Subheading`,
        body: "",
        callout: "",
        image: "",
      };
      return {
        ...prev,
        sections: [...prev.sections, newSec],
      };
    });
  }

  function moveSection(index: number, direction: -1 | 1) {
    setDraft((prev) => {
      if (!prev) return prev;
      const target = index + direction;
      if (target < 0 || target >= prev.sections.length) return prev;
      const copy = [...prev.sections];
      const [moved] = copy.splice(index, 1);
      if (!moved) return prev;
      copy.splice(target, 0, moved);
      return { ...prev, sections: copy };
    });
  }

  function removeSection(sectionId: string) {
    setDraft((prev) => {
      if (!prev) return prev;
      if (prev.sections.length <= 1) {
        return {
          ...prev,
          sections: [
            {
              id: sectionId,
              heading: "",
              body: "",
              callout: "",
              image: "",
            },
          ],
        };
      }
      return {
        ...prev,
        sections: prev.sections.filter((s) => s.id !== sectionId),
      };
    });
  }

  async function finalizeAndSave(targetStatus: BlogPostStatus) {
    if (!draft) return;
    setComposerError(null);

    if (!draft.title.trim()) {
      setComposerStep(1);
      setComposerError("Please enter an article headline in Step 1 before saving.");
      return;
    }

    const cleanSlugBase = slugifyTitle(draft.slug.trim() || draft.title);
    // Ensure slug uniqueness against other posts
    const collision = posts.some(
      (p) => p.id !== draft.id && p.slug === cleanSlugBase
    );
    const finalSlug = collision
      ? `${cleanSlugBase}-${String(Date.now()).slice(-4)}`
      : cleanSlugBase;

    const cleanTakeaways = draft.keyTakeaways
      .map((item) => item.trim())
      .filter(Boolean);

    const cleanSections = draft.sections
      .map((sec, idx) => ({
        id: sec.id || `sec-${idx + 1}`,
        heading: sec.heading.trim() || `Section ${idx + 1}`,
        body: sec.body.trim(),
        ...(sec.callout?.trim() ? { callout: sec.callout.trim() } : {}),
        ...(sec.image?.trim() ? { image: sec.image.trim() } : {}),
      }))
      .filter((sec) => sec.heading || sec.body);

    const finalSections =
      cleanSections.length > 0
        ? cleanSections
        : [
            {
              id: "sec-1",
              heading: draft.title.trim(),
              body:
                draft.excerpt.trim() ||
                "Article content updated through the Webnova Owner Publishing Studio.",
            },
          ];

    const stats = computeReadingStats(
      draft.title,
      draft.excerpt,
      cleanTakeaways,
      finalSections
    );

    const nowIso = new Date().toISOString();
    const cleanTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const finalPost: BlogPostItem = {
      ...draft,
      slug: finalSlug,
      status: targetStatus,
      title: draft.title.trim(),
      excerpt:
        draft.excerpt.trim() ||
        finalSections[0]?.body.slice(0, 180) ||
        draft.title.trim(),
      category: draft.category.trim() || "Studio Insights",
      coverImage:
        draft.coverImage.trim() || STUDIO_MEDIA_GALLERY[10]?.url || "/images/blog/design-systems.webp",
      authorName: draft.authorName.trim() || "Webnova Editorial Studio",
      authorRole: draft.authorRole.trim() || "Studio Insights",
      authorAvatar:
        draft.authorAvatar.trim() || "/images/avatars/persona-02.webp",
      readingTime: stats.label,
      publishedAt:
        targetStatus === "published" &&
        (isNewPost || draft.status === "draft")
          ? nowIso
          : draft.publishedAt || nowIso,
      updatedAt: nowIso,
      tags: cleanTags.length > 0 ? cleanTags : ["Studio Insights"],
      keyTakeaways: cleanTakeaways,
      sections: finalSections,
      seoTitle:
        draft.seoTitle.trim() ||
        `${draft.title.trim()} | Webnova Aura Enterprises`,
      seoDescription:
        draft.seoDescription.trim() ||
        draft.excerpt.trim() ||
        `${draft.title.trim()} — published via Webnova Aura Enterprises.`,
    };

    const nextList = normalizeBlogOrder(
      isNewPost
        ? [finalPost, ...posts]
        : posts.map((p) => (p.id === finalPost.id ? finalPost : p))
    );

    await onSavePosts(nextList);
    setComposerOpen(false);
    setDraft(null);
  }

  const inputClass =
    "w-full rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#141414] placeholder:text-[#8C877E] transition-colors focus:border-[#FF5A36] focus:bg-white focus:outline-none";
  const textareaClass =
    "w-full rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8C877E] leading-relaxed transition-colors focus:border-[#FF5A36] focus:bg-white focus:outline-none";

  return (
    <section aria-labelledby="blog-studio-heading" className="space-y-6">
      {/* Top Studio Header + Filter & Search Bar */}
      <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#141414]">
              <BookOpen className="h-3.5 w-3.5 text-[#FF5A36]" aria-hidden="true" />
              Editorial Publishing Studio
            </span>
            <h1
              id="blog-studio-heading"
              className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
            >
              Blog Posts &amp; Insights Library
            </h1>
            <p className="mt-1 text-sm text-[#4A4640] max-w-2xl">
              Manage published articles and private drafts visually. Toggle live
              status in one click or open the guided 3-step visual composer to
              write structured articles with studio photography and SEO tags.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewArticleComposer}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3.5 text-sm font-extrabold text-white shadow-badge transition-all hover:bg-[#141414]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>+ Write New Blog Post</span>
          </button>
        </div>

        {/* Summary Filter Pills + Search */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-t border-[#141414]/10 pt-5">
          <div
            role="tablist"
            aria-label="Filter blog posts"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: "all", label: "All Posts", count: counts.all, dot: null },
                {
                  id: "published",
                  label: "Published Live",
                  count: counts.published,
                  dot: "#1F8A5B",
                },
                {
                  id: "draft",
                  label: "Drafts",
                  count: counts.drafts,
                  dot: "#D97706",
                },
                {
                  id: "featured",
                  label: "Featured",
                  count: counts.featured,
                  dot: "#FF5A36",
                },
              ] as const
            ).map((pill) => {
              const active = filterMode === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilterMode(pill.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all border ${
                    active
                      ? "border-[#141414] bg-[#141414] text-[#FAF8F4]"
                      : "border-[#141414]/12 bg-[#FAF8F4] text-[#141414] hover:border-[#FF5A36]"
                  }`}
                >
                  {pill.dot && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: pill.dot }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{pill.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-white text-[#141414]"
                    }`}
                  >
                    {pill.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="blog-library-search" className="sr-only">
              Search blog posts
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8C877E]"
              aria-hidden="true"
            />
            <input
              id="blog-library-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, category, tag…"
              className="w-full rounded-full border border-[#141414]/15 bg-[#FAF8F4] pl-10 pr-4 py-2 text-xs sm:text-sm text-[#141414] placeholder:text-[#8C877E] focus:border-[#FF5A36] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Visual Post Library Cards Grid */}
      {filteredPosts.length === 0 ? (
        <div className="rounded-[28px] border border-[#141414]/10 bg-white p-10 text-center shadow-card space-y-4">
          <p className="font-display text-lg font-extrabold text-[#141414]">
            No blog posts match this filter
          </p>
          <p className="text-sm text-[#4A4640] max-w-md mx-auto">
            Try clearing your search filter or click{" "}
            <strong>+ Write New Blog Post</strong> to compose a fresh article in
            three guided steps.
          </p>
          <button
            type="button"
            onClick={openNewArticleComposer}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs font-extrabold text-white"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>+ Write New Blog Post</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredPosts.map((post) => {
            const isPublished = post.status === "published";
            return (
              <article
                key={post.id}
                className="group flex flex-col justify-between rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card transition-all hover:border-[#141414]/30"
              >
                <div>
                  {/* Cover Thumbnail Banner */}
                  <div
                    className="relative h-44 w-full overflow-hidden border-b border-[#141414]/10 p-3 flex items-start justify-between"
                    style={{ backgroundColor: post.pastelBg }}
                  >
                    {post.coverImage ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-[#141414]/40">
                        <ImageIcon className="h-10 w-10" aria-hidden="true" />
                      </div>
                    )}

                    {/* Top Status Badges */}
                    <div className="relative z-10 flex flex-wrap items-center gap-1.5">
                      {isPublished ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#CDEFD9] px-3 py-1 text-xs font-extrabold text-[#141414] shadow-sm">
                          <span
                            className="text-[#157347]"
                            aria-hidden="true"
                          >
                            ●
                          </span>
                          <span>Published Live</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#FFE27A] px-3 py-1 text-xs font-extrabold text-[#141414] shadow-sm">
                          <span
                            className="text-[#B45309]"
                            aria-hidden="true"
                          >
                            ◐
                          </span>
                          <span>Draft (Hidden from Public)</span>
                        </span>
                      )}

                      {post.isFeatured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#141414] px-3 py-1 text-xs font-extrabold text-[#FFE27A] shadow-sm">
                          <span>★ Featured</span>
                        </span>
                      )}
                    </div>

                    {/* Category Pill */}
                    <span
                      className="relative z-10 rounded-full border border-[#141414]/15 px-3 py-1 text-[11px] font-extrabold text-[#141414] shadow-sm"
                      style={{ backgroundColor: post.pastelBg }}
                    >
                      {post.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E6960] font-medium">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readingTime}
                      </span>
                      <span>·</span>
                      <span>Updated {formatShortDate(post.updatedAt)}</span>
                      <span>·</span>
                      <span>{post.sections.length} sec</span>
                    </div>

                    <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#141414] leading-snug line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#4A4640] leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Clean Card Footer Actions */}
                <div className="border-t border-[#141414]/10 bg-[#FAF8F4]/70 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleToggleStatus(post)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-colors disabled:opacity-60 ${
                        isPublished
                          ? "border border-[#141414]/20 bg-white text-[#141414] hover:bg-[#FFE27A]"
                          : "bg-[#157347] text-white hover:bg-[#141414]"
                      }`}
                    >
                      <span>
                        {isPublished ? "Move to Draft" : "Publish Now"}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleToggleFeatured(post)}
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors disabled:opacity-60 ${
                        post.isFeatured
                          ? "border-[#141414] bg-[#FFE27A] text-[#141414]"
                          : "border-[#141414]/15 bg-white text-[#4A4640] hover:text-[#141414]"
                      }`}
                    >
                      <Star
                        className={`h-3 w-3 ${
                          post.isFeatured ? "fill-[#141414]" : ""
                        }`}
                        aria-hidden="true"
                      />
                      <span>{post.isFeatured ? "Unfeature" : "★ Feature"}</span>
                    </button>

                    {isPublished && (
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-white px-3 py-1.5 text-xs font-bold text-[#141414] transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
                      >
                        <span>Preview Live ↗</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditArticleComposer(post)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-3.5 py-1.5 text-xs font-bold text-[#FAF8F4] transition-colors hover:bg-[#FF5A36] hover:text-white"
                    >
                      <Pencil className="h-3 w-3" aria-hidden="true" />
                      <span>Edit Post</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleDuplicatePost(post)}
                      title="Duplicate post as draft"
                      aria-label={`Duplicate ${post.title}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-white px-2.5 py-1.5 text-xs font-bold text-[#4A4640] hover:text-[#141414] disabled:opacity-60"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only">Duplicate</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => setDeleteTarget(post)}
                      title="Delete post"
                      aria-label={`Delete ${post.title}`}
                      className="inline-flex items-center justify-center rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] p-1.5 text-[#9E2810] transition-colors hover:bg-[#FF5A36] hover:text-white disabled:opacity-60"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* ==================================================================== */}
      {/* DELETE CONFIRMATION MODAL                                            */}
      {/* ==================================================================== */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-blog-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-[28px] border-2 border-[#141414] bg-white p-6 shadow-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2EE] px-3 py-1 text-xs font-extrabold text-[#9E2810]">
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Confirm Deletion
            </span>

            <h3
              id="delete-blog-modal-title"
              className="font-display text-xl font-extrabold text-[#141414]"
            >
              Delete this blog post?
            </h3>

            <p className="text-sm text-[#4A4640] leading-relaxed">
              You are about to permanently remove{" "}
              <strong className="text-[#141414]">
                &ldquo;{deleteTarget.title}&rdquo;
              </strong>{" "}
              from the library. Tip: If you only want to hide it from visitors,
              use <strong>Move to Draft</strong> instead.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-[#141414]/20 bg-[#FAF8F4] px-4 py-2 text-xs font-bold text-[#141414]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#141414] disabled:opacity-60"
              >
                {isSaving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* FOCUSED 3-STEP VISUAL ARTICLE COMPOSER SLIDE-OVER DRAWER             */}
      {/* ==================================================================== */}
      {composerOpen && draft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-composer-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#141414]/50 backdrop-blur-xs"
        >
          {/* Backdrop click area */}
          <div
            className="hidden sm:block flex-1"
            onClick={() => {
              if (!isSaving) setComposerOpen(false);
            }}
          />

          <div className="relative flex h-full w-full max-w-3xl flex-col bg-[#FAF8F4] text-[#141414] shadow-2xl border-l border-[#141414]/15">
            {/* Sticky Composer Header + 3-Step Progress Stepper */}
            <div className="border-b border-[#141414]/12 bg-white px-5 py-4 sm:px-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#141414]">
                    <Sparkles
                      className="h-3 w-3 text-[#FF5A36]"
                      aria-hidden="true"
                    />
                    {isNewPost ? "New Studio Article" : "Edit Studio Article"}
                  </span>
                  <h2
                    id="blog-composer-title"
                    className="mt-1 font-display text-lg sm:text-xl font-extrabold text-[#141414] truncate max-w-md sm:max-w-xl"
                  >
                    {draft.title.trim() || "Untitled Article"}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-3 py-1 text-xs font-bold text-[#4A4640]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {readingStats.label}
                  </span>

                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => setComposerOpen(false)}
                    aria-label="Close article composer (Esc)"
                    className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold text-[#141414] hover:border-[#FF5A36]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    <span>Esc</span>
                  </button>
                </div>
              </div>

              {/* 3-Step Guided Stepper */}
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { step: 1, label: "1. Headline & Cover" },
                    { step: 2, label: "2. Article Sections & Callouts" },
                    { step: 3, label: "3. SEO & Publish" },
                  ] as const
                ).map((item) => {
                  const active = composerStep === item.step;
                  const done = composerStep > item.step;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setComposerStep(item.step)}
                      className={`flex items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-xs font-extrabold transition-all border ${
                        active
                          ? "border-[#141414] bg-[#141414] text-[#FAF8F4]"
                          : done
                          ? "border-[#141414]/20 bg-[#CDEFD9] text-[#141414]"
                          : "border-[#141414]/10 bg-[#FAF8F4] text-[#4A4640] hover:text-[#141414]"
                      }`}
                    >
                      {done && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {composerError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-2xl border border-[#FF5A36]/40 bg-[#FFF2EE] px-4 py-2.5 text-xs font-bold text-[#8F2009]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#FF5A36]" aria-hidden="true" />
                  <span>{composerError}</span>
                </div>
              )}
            </div>

            {/* Scrollable Step Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 space-y-6">
              {/* ============================================================ */}
              {/* STEP 1: HEADLINE, CATEGORY, AUTHOR & VISUAL COVER PICKER     */}
              {/* ============================================================ */}
              {composerStep === 1 && (
                <div className="space-y-5">
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-4">
                    <div>
                      <label
                        htmlFor="blog-title-input"
                        className="block text-sm font-extrabold text-[#141414] mb-1.5"
                      >
                        Article Headline *
                      </label>
                      <input
                        id="blog-title-input"
                        type="text"
                        value={draft.title}
                        onChange={(e) => handleTitleChange(e.target.value)}
                        placeholder="e.g., How Modular Web Systems Keep Your Business Fast & Editable"
                        className={`${inputClass} text-base font-bold`}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="blog-slug-input"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                        >
                          URL Slug (<code>/blog/...</code>)
                        </label>
                        <input
                          id="blog-slug-input"
                          type="text"
                          value={draft.slug}
                          onChange={(e) => {
                            setSlugTouched(true);
                            setDraft({ ...draft, slug: e.target.value });
                          }}
                          placeholder="auto-generated-from-title"
                          className={`${inputClass} font-mono text-xs`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="blog-category-input"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                        >
                          Category
                        </label>
                        <input
                          id="blog-category-input"
                          type="text"
                          value={draft.category}
                          onChange={(e) =>
                            setDraft({ ...draft, category: e.target.value })
                          }
                          placeholder="Web Architecture"
                          className={inputClass}
                        />
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {CATEGORY_PRESETS.map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() =>
                                setDraft({ ...draft, category: cat })
                              }
                              className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors border ${
                                draft.category === cat
                                  ? "border-[#141414] bg-[#141414] text-white"
                                  : "border-[#141414]/12 bg-[#FAF8F4] text-[#4A4640] hover:text-[#141414]"
                              }`}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Pastel Card Theme */}
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-2">
                        Pastel Card Surface Theme
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {PASTEL_THEMES.map((theme) => {
                          const active = draft.pastelBg === theme.value;
                          return (
                            <button
                              key={theme.value}
                              type="button"
                              onClick={() =>
                                setDraft({ ...draft, pastelBg: theme.value })
                              }
                              style={{ backgroundColor: theme.value }}
                              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#141414] border transition-all ${
                                active
                                  ? "border-[#141414] ring-2 ring-[#141414]/20"
                                  : "border-[#141414]/15 opacity-80 hover:opacity-100"
                              }`}
                            >
                              <span>{theme.label}</span>
                              <span className="font-mono text-[10px] opacity-75">
                                {theme.value}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Author & Tags */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[#141414]/10 pt-4">
                      <div>
                        <label
                          htmlFor="blog-author-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                        >
                          Author Name
                        </label>
                        <input
                          id="blog-author-name"
                          type="text"
                          value={draft.authorName}
                          onChange={(e) =>
                            setDraft({ ...draft, authorName: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="blog-author-role"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                        >
                          Author Role / Subtitle
                        </label>
                        <input
                          id="blog-author-role"
                          type="text"
                          value={draft.authorRole}
                          onChange={(e) =>
                            setDraft({ ...draft, authorRole: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <span className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5">
                          Author Portrait Preset
                        </span>
                        <div className="flex items-center gap-2">
                          {AUTHOR_AVATAR_PRESETS.map((av) => (
                            <button
                              key={av.url}
                              type="button"
                              onClick={() =>
                                setDraft({ ...draft, authorAvatar: av.url })
                              }
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${
                                draft.authorAvatar === av.url
                                  ? "border-[#141414] bg-[#FFE27A]"
                                  : "border-[#141414]/15 bg-[#FAF8F4]"
                              }`}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={av.url}
                                alt={av.label}
                                className="h-5 w-5 rounded-full object-cover"
                              />
                              <span>{av.label.replace("Persona ", "#")}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="blog-tags-input"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                        >
                          Topic Tags (comma-separated)
                        </label>
                        <input
                          id="blog-tags-input"
                          type="text"
                          value={tagsInput}
                          onChange={(e) => setTagsInput(e.target.value)}
                          placeholder="Next.js SSR, Technical SEO, CMS"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Visual Cover Picker */}
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-extrabold text-[#141414]">
                          Visual Cover Photo
                        </h3>
                        <p className="text-xs text-[#4A4640]">
                          Pick a curated studio WebP visual below, upload an
                          image, or paste a custom URL.
                        </p>
                      </div>

                      <div>
                        <input
                          ref={coverFileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleCoverFileChange}
                          className="sr-only"
                        />
                        <button
                          type="button"
                          disabled={isUploadingCover}
                          onClick={() => coverFileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2 text-xs font-bold text-white hover:bg-[#FF5A36] disabled:opacity-60"
                        >
                          {isUploadingCover ? (
                            <Loader2
                              className="h-3.5 w-3.5 animate-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {isUploadingCover ? "Uploading…" : "Upload Image"}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Instant Cover Preview */}
                    <div
                      className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#141414]/15 flex items-end p-3"
                      style={{ backgroundColor: draft.pastelBg }}
                    >
                      {draft.coverImage && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={draft.coverImage}
                          alt="Selected cover preview"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )}
                      <span className="relative z-10 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] font-bold text-[#141414] shadow-sm truncate max-w-full">
                        {draft.coverImage || "No cover selected"}
                      </span>
                    </div>

                    {/* Custom URL Input */}
                    <div>
                      <label
                        htmlFor="blog-cover-url"
                        className="block text-xs font-bold text-[#4A4640] mb-1"
                      >
                        Cover Image URL
                      </label>
                      <input
                        id="blog-cover-url"
                        type="text"
                        value={draft.coverImage}
                        onChange={(e) =>
                          setDraft({ ...draft, coverImage: e.target.value })
                        }
                        placeholder="/images/blog/design-systems.webp or https://..."
                        className={`${inputClass} font-mono text-xs`}
                      />
                    </div>

                    {/* Clickable STUDIO_MEDIA_GALLERY Grid */}
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-2">
                        Studio Media Gallery (1-Click Pick)
                      </span>
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {STUDIO_MEDIA_GALLERY.map((media) => {
                          const selected = draft.coverImage === media.url;
                          return (
                            <button
                              key={media.url}
                              type="button"
                              onClick={() =>
                                setDraft({ ...draft, coverImage: media.url })
                              }
                              className={`group relative overflow-hidden rounded-xl border-2 text-left transition-all ${
                                selected
                                  ? "border-[#FF5A36] ring-2 ring-[#FF5A36]/30"
                                  : "border-[#141414]/10 hover:border-[#141414]"
                              }`}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={media.url}
                                alt={media.label}
                                className="h-16 w-full object-cover"
                              />
                              <div className="bg-white px-1.5 py-1 text-[10px] font-bold text-[#141414] truncate">
                                {media.label}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================ */}
              {/* STEP 2: EXCERPT, TAKEAWAYS & STRUCTURED SECTION BUILDER      */}
              {/* ============================================================ */}
              {composerStep === 2 && (
                <div className="space-y-5">
                  {/* Automatic Reading-Time Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#141414]/12 bg-[#CFE3FF]/50 px-4 py-3 text-xs font-bold text-[#141414]">
                    <span>
                      Structured Article Body · Auto-formatted for mobile &amp;
                      desktop reading
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-extrabold shadow-xs">
                      <Clock className="h-3.5 w-3.5 text-[#FF5A36]" aria-hidden="true" />
                      {readingStats.label} (~{readingStats.words} words)
                    </span>
                  </div>

                  {/* Short Excerpt */}
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-3">
                    <label
                      htmlFor="blog-excerpt-input"
                      className="block text-sm font-extrabold text-[#141414]"
                    >
                      Short Summary Excerpt
                    </label>
                    <p className="text-xs text-[#4A4640]">
                      Shown on blog cards and article intros (1–2 crisp
                      sentences).
                    </p>
                    <textarea
                      id="blog-excerpt-input"
                      rows={3}
                      value={draft.excerpt}
                      onChange={(e) =>
                        setDraft({ ...draft, excerpt: e.target.value })
                      }
                      placeholder="Summarize what the reader will learn and why it matters…"
                      className={textareaClass}
                    />
                  </div>

                  {/* Key Takeaways Builder */}
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-extrabold text-[#141414]">
                          Key Takeaways Box (Bullet Summary)
                        </h3>
                        <p className="text-xs text-[#4A4640]">
                          Scannable bullet takeaways highlighted at the top of
                          the article.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            keyTakeaways: [...draft.keyTakeaways, ""],
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold text-[#141414] hover:border-[#FF5A36]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Takeaway</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {draft.keyTakeaways.map((takeaway, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFE27A] text-xs font-extrabold text-[#141414]">
                            {idx + 1}
                          </span>
                          <input
                            type="text"
                            aria-label={`Key takeaway ${idx + 1}`}
                            value={takeaway}
                            onChange={(e) => {
                              const copy = [...draft.keyTakeaways];
                              copy[idx] = e.target.value;
                              setDraft({ ...draft, keyTakeaways: copy });
                            }}
                            placeholder="Enter a concise takeaway bullet…"
                            className={inputClass}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                keyTakeaways: draft.keyTakeaways.filter(
                                  (_, i) => i !== idx
                                ),
                              })
                            }
                            aria-label={`Remove takeaway ${idx + 1}`}
                            className="rounded-full p-2 text-[#8C877E] hover:bg-[#FFF2EE] hover:text-[#9E2810]"
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Structured Section Builder */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-extrabold text-[#141414]">
                        Article Sections ({draft.sections.length})
                      </h3>
                      <button
                        type="button"
                        onClick={addSection}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#FF5A36]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>+ Add Section</span>
                      </button>
                    </div>

                    {draft.sections.map((sec, idx) => {
                      const galleryOpen = openSectionGalleryId === sec.id;
                      const isUploadingThis = uploadingSectionId === sec.id;
                      return (
                        <div
                          key={sec.id}
                          className="rounded-[24px] border border-[#141414]/12 bg-white p-5 space-y-4"
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-[#141414]/10 pb-3">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F4] px-3 py-1 text-xs font-extrabold text-[#141414]">
                              Section {idx + 1}
                            </span>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveSection(idx, -1)}
                                aria-label={`Move section ${idx + 1} up`}
                                className="rounded-full border border-[#141414]/12 p-1.5 text-[#141414] hover:bg-[#FAF8F4] disabled:opacity-35"
                              >
                                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === draft.sections.length - 1}
                                onClick={() => moveSection(idx, 1)}
                                aria-label={`Move section ${idx + 1} down`}
                                className="rounded-full border border-[#141414]/12 p-1.5 text-[#141414] hover:bg-[#FAF8F4] disabled:opacity-35"
                              >
                                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeSection(sec.id)}
                                aria-label={`Delete section ${idx + 1}`}
                                className="rounded-full border border-[#FF5A36]/25 bg-[#FFF2EE] p-1.5 text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor={`sec-heading-${sec.id}`}
                              className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                            >
                              Section H2 Subheading
                            </label>
                            <input
                              id={`sec-heading-${sec.id}`}
                              type="text"
                              value={sec.heading}
                              onChange={(e) =>
                                updateSection(sec.id, {
                                  heading: e.target.value,
                                })
                              }
                              placeholder="Subheading for this section…"
                              className={`${inputClass} font-bold`}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor={`sec-body-${sec.id}`}
                              className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                            >
                              Body Paragraphs (use blank line between
                              paragraphs)
                            </label>
                            <textarea
                              id={`sec-body-${sec.id}`}
                              rows={5}
                              value={sec.body}
                              onChange={(e) =>
                                updateSection(sec.id, { body: e.target.value })
                              }
                              placeholder="Write your section insights clearly…"
                              className={textareaClass}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor={`sec-callout-${sec.id}`}
                              className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                            >
                              Highlight Callout Quote (Optional)
                            </label>
                            <input
                              id={`sec-callout-${sec.id}`}
                              type="text"
                              value={sec.callout || ""}
                              onChange={(e) =>
                                updateSection(sec.id, {
                                  callout: e.target.value,
                                })
                              }
                              placeholder="Optional editorial pull-quote or practical rule…"
                              className={inputClass}
                            />
                          </div>

                          {/* Optional Section Image Picker */}
                          <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#141414]">
                                Optional Section Illustration
                              </span>

                              <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenSectionGalleryId(
                                      galleryOpen ? null : sec.id
                                    )
                                  }
                                  className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-white px-3 py-1 text-xs font-bold text-[#141414] hover:border-[#FF5A36]"
                                >
                                  <ImageIcon
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {galleryOpen
                                      ? "Hide Studio Gallery"
                                      : "Pick Studio Visual"}
                                  </span>
                                </button>

                                <label className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#141414]/15 bg-white px-3 py-1 text-xs font-bold text-[#141414] hover:border-[#FF5A36]">
                                  {isUploadingThis ? (
                                    <Loader2
                                      className="h-3.5 w-3.5 animate-spin"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Upload
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>Upload</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                      handleSectionImageUpload(sec.id, e)
                                    }
                                    className="sr-only"
                                  />
                                </label>

                                {sec.image && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateSection(sec.id, { image: "" })
                                    }
                                    className="rounded-full px-2.5 py-1 text-xs font-bold text-[#9E2810] hover:bg-[#FFF2EE]"
                                  >
                                    Clear
                                  </button>
                                )}
                              </div>
                            </div>

                            {sec.image && (
                              <div className="flex items-center gap-3">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={sec.image}
                                  alt="Section visual preview"
                                  className="h-14 w-20 rounded-xl object-cover border border-[#141414]/10"
                                />
                                <input
                                  type="text"
                                  aria-label="Section image URL"
                                  value={sec.image}
                                  onChange={(e) =>
                                    updateSection(sec.id, {
                                      image: e.target.value,
                                    })
                                  }
                                  className="flex-1 rounded-xl border border-[#141414]/12 bg-white px-3 py-1.5 font-mono text-xs"
                                />
                              </div>
                            )}

                            {galleryOpen && (
                              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 pt-1">
                                {STUDIO_MEDIA_GALLERY.map((media) => (
                                  <button
                                    key={media.url}
                                    type="button"
                                    onClick={() => {
                                      updateSection(sec.id, {
                                        image: media.url,
                                      });
                                      setOpenSectionGalleryId(null);
                                    }}
                                    className={`overflow-hidden rounded-xl border-2 text-left ${
                                      sec.image === media.url
                                        ? "border-[#FF5A36]"
                                        : "border-[#141414]/10 hover:border-[#141414]"
                                    }`}
                                  >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={media.url}
                                      alt={media.label}
                                      className="h-12 w-full object-cover"
                                    />
                                    <div className="bg-white px-1.5 py-0.5 text-[10px] font-bold truncate">
                                      {media.label}
                                    </div>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    <button
                      type="button"
                      onClick={addSection}
                      className="w-full rounded-2xl border-2 border-dashed border-[#141414]/20 bg-white py-3 text-xs font-extrabold text-[#141414] hover:border-[#FF5A36] hover:text-[#FF5A36]"
                    >
                      + Add Another Article Section
                    </button>
                  </div>
                </div>
              )}

              {/* ============================================================ */}
              {/* STEP 3: LIVE BLOG CARD PREVIEW, SEO METADATA & PUBLISH       */}
              {/* ============================================================ */}
              {composerStep === 3 && (
                <div className="space-y-5">
                  {/* Live Visual Blog Card Preview */}
                  <div className="rounded-[24px] border border-[#141414]/12 bg-white p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#4A4640]">
                        Live Public Blog Card Preview
                      </span>
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-extrabold text-[#141414]">
                        <input
                          type="checkbox"
                          checked={draft.isFeatured}
                          onChange={(e) =>
                            setDraft({ ...draft, isFeatured: e.target.checked })
                          }
                          className="h-4 w-4 accent-[#FF5A36]"
                        />
                        <span>★ Feature on Blog Hub</span>
                      </label>
                    </div>

                    <div className="overflow-hidden rounded-[22px] border border-[#141414]/15 bg-[#FAF8F4]">
                      <div
                        className="relative h-44 w-full overflow-hidden p-3 flex items-start justify-between border-b border-[#141414]/10"
                        style={{ backgroundColor: draft.pastelBg }}
                      >
                        {draft.coverImage && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={draft.coverImage}
                            alt={draft.title || "Preview"}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        )}
                        <span
                          className="relative z-10 rounded-full border border-[#141414]/15 px-3 py-1 text-xs font-extrabold text-[#141414]"
                          style={{ backgroundColor: draft.pastelBg }}
                        >
                          {draft.category || "Studio Insights"}
                        </span>
                        {draft.isFeatured && (
                          <span className="relative z-10 rounded-full bg-[#141414] px-3 py-1 text-xs font-extrabold text-[#FFE27A]">
                            ★ Featured
                          </span>
                        )}
                      </div>

                      <div className="p-5 space-y-2">
                        <div className="text-xs font-semibold text-[#6E6960]">
                          {readingStats.label} · {draft.authorName}
                        </div>
                        <h3 className="font-display text-xl font-extrabold text-[#141414]">
                          {draft.title.trim() ||
                            "Your Article Headline Appears Here"}
                        </h3>
                        <p className="text-sm text-[#4A4640] leading-relaxed">
                          {draft.excerpt.trim() ||
                            "Your short article summary excerpt renders cleanly below the headline."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Per-Post SEO Metadata */}
                  <div className="rounded-[24px] border border-[#141414]/12 bg-white p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-extrabold text-[#141414]">
                          Search &amp; Social Metadata (SSR HTML)
                        </h3>
                        <p className="text-xs text-[#4A4640]">
                          Rendered directly inside raw server HTML{" "}
                          <code>&lt;title&gt;</code>, meta description, and{" "}
                          <code>BlogPosting</code> JSON-LD.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            seoTitle: `${draft.title.trim()} | Webnova Aura Enterprises`,
                            seoDescription: draft.excerpt.trim(),
                          })
                        }
                        className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold text-[#141414] hover:border-[#FF5A36]"
                      >
                        Auto-Fill from Headline &amp; Excerpt
                      </button>
                    </div>

                    <div>
                      <label
                        htmlFor="blog-seo-title"
                        className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                      >
                        SEO Page Title
                      </label>
                      <input
                        id="blog-seo-title"
                        type="text"
                        value={draft.seoTitle}
                        onChange={(e) =>
                          setDraft({ ...draft, seoTitle: e.target.value })
                        }
                        placeholder={`${
                          draft.title.trim() || "Article Title"
                        } | Webnova Aura Enterprises`}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="blog-seo-desc"
                        className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                      >
                        SEO Meta Description
                      </label>
                      <textarea
                        id="blog-seo-desc"
                        rows={3}
                        value={draft.seoDescription}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            seoDescription: e.target.value,
                          })
                        }
                        placeholder={
                          draft.excerpt.trim() ||
                          "Concise 140–160 character search engine summary…"
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Composer Footer Navigation */}
            <div className="border-t border-[#141414]/12 bg-white px-5 py-4 sm:px-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                {composerStep > 1 ? (
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() =>
                      setComposerStep((s) =>
                        s === 3 ? 2 : 1
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/20 bg-[#FAF8F4] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#141414] hover:border-[#141414]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => setComposerOpen(false)}
                    className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#4A4640] hover:text-[#141414]"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {composerStep < 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (composerStep === 1 && !draft.title.trim()) {
                        setComposerError(
                          "Please give your article a headline before moving to Step 2."
                        );
                        return;
                      }
                      setComposerError(null);
                      setComposerStep((s) => (s === 1 ? 2 : 3));
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-[#FAF8F4] hover:bg-[#FF5A36] hover:text-white"
                  >
                    <span>
                      Next:{" "}
                      {composerStep === 1
                        ? "Article Sections"
                        : "SEO & Publish"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => finalizeAndSave("draft")}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#141414] bg-[#FFE27A] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#141414] transition-colors hover:bg-[#141414] hover:text-white disabled:opacity-60"
                    >
                      {isSaving && (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      )}
                      <span>Save as Draft</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => finalizeAndSave("published")}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-badge transition-colors hover:bg-[#141414] disabled:opacity-60"
                    >
                      {isSaving ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>Publish Live Now</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default BlogPublisherTab;
