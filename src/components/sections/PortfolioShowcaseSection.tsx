"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import type { PageContent, PortfolioItem } from "@/types/cms";
import { MANDATORY_DEMO_BADGE } from "@/lib/cms/default-seed";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface PortfolioShowcaseSectionProps {
  pages: PageContent;
  portfolio: PortfolioItem[];
  standalone?: boolean;
}

const FILTER_CATEGORIES = [
  "All Concepts",
  "Business Website",
  "Landing Page & Funnel",
  "E-Commerce Concept",
  "Redesign & UX",
] as const;

type FilterCategory = (typeof FILTER_CATEGORIES)[number];

function ConceptMockupArtwork({
  item,
  variant = "card",
}: {
  item: PortfolioItem;
  variant?: "card" | "modal";
}) {
  const badgeLabel = item.demoBadge || MANDATORY_DEMO_BADGE;

  if (item.imageUrl?.trim()) {
    const heightClass =
      variant === "modal"
        ? "h-56 sm:h-72 lg:h-80"
        : "h-52 sm:h-60";

    return (
      <div className="w-full rounded-[20px] overflow-hidden border border-[#141414]/12 bg-white shadow-sm">
        {/* Studio Browser Preview Header */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#FFFCF3] border-b border-[#141414]/10">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A36]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFE27A] border border-[#141414]/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#CDEFD9] border border-[#141414]/15" />
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#141414]/10 text-[10px] font-semibold text-[#4A4640] truncate max-w-[210px]">
            concept://{item.slug}
          </span>
          <span className="text-[10px] font-bold text-[#8C877E] uppercase tracking-wide shrink-0">
            WebP Concept
          </span>
        </div>

        {/* High-Res Bundled WebP Cover Photography */}
        <div className={`relative w-full ${heightClass} overflow-hidden bg-[#FAF8F4]`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.imageUrl}
            alt={`${item.title} — ${badgeLabel}`}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            loading="lazy"
          />
          {item.deliverables?.[0] && (
            <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-md border border-[#141414]/12 px-3 py-1 text-[11px] font-bold text-[#141414] shadow-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#FF5A36]"
                aria-hidden="true"
              />
              <span>{item.deliverables[0]}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Bespoke category-matched UI mockup browser frame
  return (
    <div
      className="w-full rounded-[18px] bg-white border border-[#141414]/12 shadow-sm p-3.5 sm:p-4 select-none group-hover:-translate-y-0.5 transition-transform duration-300"
      aria-hidden="true"
    >
      {/* Window Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#141414]/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A36]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFE27A] border border-[#141414]/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#CDEFD9] border border-[#141414]/15" />
        </div>
        <div className="px-2.5 py-0.5 rounded-full bg-[#FAF8F4] border border-[#141414]/10 text-[10px] font-semibold text-[#4A4640] truncate max-w-[190px]">
          concept://{item.slug}
        </div>
        <span className="text-[10px] font-bold text-[#8C877E] uppercase">
          UI Study
        </span>
      </div>

      {item.category === "Business Website" && (
        <div className="grid grid-cols-12 gap-2.5 items-stretch">
          <div className="col-span-7 rounded-xl bg-[#FAF8F4] border border-[#141414]/[0.08] p-3 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-[#CFE3FF] px-2 py-0.5 text-[9px] font-bold text-[#141414]">
                Outpatient Intake UI
              </span>
              <div className="mt-2 h-2.5 w-5/6 rounded-full bg-[#141414]" />
              <div className="mt-1.5 h-2 w-2/3 rounded-full bg-[#141414]/35" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              <span className="rounded-md bg-white border border-[#141414]/10 px-2 py-0.5 text-[8.5px] font-semibold text-[#141414]">
                Departments
              </span>
              <span className="rounded-md bg-[#141414] text-white px-2 py-0.5 text-[8.5px] font-semibold">
                Request Slot
              </span>
            </div>
          </div>
          <div className="col-span-5 space-y-2">
            <div className="rounded-xl bg-[#CFE3FF]/50 border border-[#141414]/10 p-2.5">
              <div className="text-[8.5px] font-bold text-[#141414]">
                4-Field Booking
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="h-2 rounded bg-white border border-[#141414]/10" />
                <div className="h-2 rounded bg-white border border-[#141414]/10" />
              </div>
            </div>
            <div className="rounded-xl bg-[#FAF8F4] border border-[#141414]/10 p-2 flex items-center justify-between">
              <span className="text-[8.5px] font-bold text-[#4A4640]">
                WCAG AA
              </span>
              <span className="w-4 h-4 rounded-full bg-[#CDEFD9] border border-[#141414]/15 inline-flex items-center justify-center text-[8px] font-bold text-[#141414]">
                ✓
              </span>
            </div>
          </div>
        </div>
      )}

      {item.category === "E-Commerce Concept" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <span className="rounded-full bg-[#141414] text-white px-2 py-0.5 text-[8.5px] font-bold">
                Ceramics
              </span>
              <span className="rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-2 py-0.5 text-[8.5px] font-semibold text-[#141414]">
                Tableware
              </span>
              <span className="rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-2 py-0.5 text-[8.5px] font-semibold text-[#141414]">
                Care Guide
              </span>
            </div>
            <span className="text-[9px] font-bold text-[#141414]">
              Sample Catalog
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["#FFD0E4", "#FFE27A", "#CDEFD9"].map((swatch, sIdx) => (
              <div
                key={swatch}
                className="rounded-xl bg-[#FAF8F4] border border-[#141414]/10 p-2"
              >
                <div
                  style={{ backgroundColor: swatch }}
                  className="h-10 rounded-lg border border-[#141414]/10 flex items-center justify-center"
                >
                  <div className="w-4 h-4 rounded-full bg-white/85 border border-[#141414]/15" />
                </div>
                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[#141414]" />
                <div className="mt-1 text-[8px] font-semibold text-[#8C877E]">
                  Item 0{sIdx + 1} (Demo)
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {item.category === "Landing Page & Funnel" && (
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-8 rounded-xl bg-[#FAF8F4] border border-[#141414]/10 p-3">
            <span className="inline-block rounded-full bg-[#FFE27A] px-2 py-0.5 text-[8.5px] font-bold text-[#141414]">
              Outcome-First B2B Brief
            </span>
            <div className="mt-2 h-2.5 w-4/5 rounded-full bg-[#141414]" />
            <div className="mt-1.5 h-2 w-3/5 rounded-full bg-[#141414]/35" />
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {["01 Audit", "02 Rollout", "03 Handover"].map((st) => (
                <div
                  key={st}
                  className="rounded-md bg-white border border-[#141414]/10 px-1.5 py-1 text-[8px] font-bold text-[#141414] text-center"
                >
                  {st}
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-4 rounded-xl bg-[#141414] text-white p-2.5 flex flex-col justify-between">
            <span className="text-[8.5px] font-bold text-[#FFE27A]">
              Scope Intake
            </span>
            <div className="space-y-1 my-1.5">
              <div className="h-2 rounded bg-white/20" />
              <div className="h-2 rounded bg-white/20" />
            </div>
            <span className="rounded-full bg-[#FF5A36] text-white text-[8px] font-bold py-0.5 text-center">
              Qualify →
            </span>
          </div>
        </div>
      )}

      {item.category === "Redesign & UX" && (
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-[#FAF8F4] border border-dashed border-[#141414]/20 p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[8.5px] font-bold uppercase text-[#8C877E]">
                Before Study
              </span>
              <span className="text-[8px] font-bold text-[#FF5A36]">
                Desktop-Only
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-full rounded bg-[#141414]/15" />
              <div className="h-6 w-[108%] rounded bg-[#141414]/10" />
              <div className="h-2 w-2/3 rounded bg-[#141414]/15" />
            </div>
          </div>
          <div className="rounded-xl bg-[#CDEFD9]/55 border border-[#141414]/15 p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[8.5px] font-bold uppercase text-[#141414]">
                Refactored Grid
              </span>
              <span className="text-[8px] font-bold text-[#141414]">
                H1–H3 + CMS
              </span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="h-8 rounded-lg bg-white border border-[#141414]/10 p-1.5">
                <div className="h-1.5 w-3/4 rounded-full bg-[#141414]" />
              </div>
              <div className="h-8 rounded-lg bg-white border border-[#141414]/10 p-1.5">
                <div className="h-1.5 w-2/3 rounded-full bg-[#141414]" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function PortfolioShowcaseSection({
  pages,
  portfolio,
  standalone = false,
}: PortfolioShowcaseSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const HeadingTag = standalone ? "h1" : "h2";

  const [activeCategory, setActiveCategory] =
    useState<FilterCategory>("All Concepts");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const visiblePortfolio = [...(portfolio ?? [])]
    .filter((item) => item.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const filteredItems =
    activeCategory === "All Concepts"
      ? visiblePortfolio
      : visiblePortfolio.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="bg-[#FAF8F4] py-20 lg:py-32 px-5 sm:px-10 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[680px]"
          >
            <SpeechBadge label={pages.portfolioBadge} bg="#CFE3FF" />
            <HeadingTag
              id="portfolio-heading"
              className="mt-5 font-display font-bold text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.03] tracking-[-0.035em] text-[#141414]"
            >
              {pages.portfolioHeading}
            </HeadingTag>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:max-w-[430px] text-[16px] leading-[1.65] text-[#4A4640]"
          >
            {pages.portfolioSubtitle}
          </motion.p>
        </div>

        {/* Mandatory Portfolio Disclaimer Banner */}
        {pages.portfolioDisclaimer && (
          <div
            role="note"
            aria-label="Concept portfolio disclosure"
            className="mt-8 rounded-[22px] bg-white border border-[#141414]/12 px-5 py-4 shadow-card flex flex-col sm:flex-row items-start sm:items-center gap-3.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#FFE27A] px-3.5 py-1 text-[11.5px] font-bold shrink-0">
              <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{MANDATORY_DEMO_BADGE}</span>
            </span>
            <p className="text-[14px] leading-[1.55] text-[#4A4640]">
              {pages.portfolioDisclaimer}
            </p>
          </div>
        )}

        {/* Interactive Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter concept portfolio by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {FILTER_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[#141414] text-white shadow-badge"
                    : "bg-white text-[#141414] border border-[#141414]/12 hover:border-[#141414]/35"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Concept Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-[28px] bg-white border border-[#141414]/10 p-10 text-center">
            <p className="font-display font-bold text-[20px] text-[#141414]">
              No demonstration concepts match “{activeCategory}” yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All Concepts")}
              className="mt-4 inline-flex items-center rounded-full bg-[#141414] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[var(--brand-accent,#FF5A36)] transition-colors"
            >
              Show All Concepts
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filteredItems.map((item, idx) => {
              const badgeLabel = item.demoBadge || MANDATORY_DEMO_BADGE;

              return (
                <motion.article
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-[32px] bg-white border border-[#141414]/10 p-3.5 sm:p-4 shadow-card flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Pastel Stage with Mandatory High-Contrast Compliance Badge + UI Mockup */}
                    <div
                      style={{ backgroundColor: item.pastelBg }}
                      className="rounded-[24px] p-4 sm:p-6 border border-[#141414]/[0.06] space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-white/90 border border-[#141414]/12 px-3 py-1 text-[12px] font-bold text-[#141414]">
                          {item.category}
                        </span>

                        {/* MANDATORY COMPLIANCE BADGE ON EVERY PORTFOLIO CARD */}
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#FFE27A] px-3.5 py-1 text-[11.5px] font-bold tracking-[0.01em] shadow-badge">
                          <Sparkles
                            className="w-3 h-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{badgeLabel}</span>
                        </span>
                      </div>

                      <ConceptMockupArtwork item={item} />
                    </div>

                    {/* Card Narrative: Title, Summary, Challenge, Solution */}
                    <div className="px-2.5 sm:px-3 pt-6 pb-2">
                      <h3 className="font-display font-bold text-[23px] sm:text-[26px] leading-[1.15] tracking-[-0.03em] text-[#141414]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-[1.62] text-[#4A4640]">
                        {item.summary}
                      </p>

                      {/* Challenge & Solution Architectural Breakdown */}
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-[18px] bg-[#FAF8F4] border border-[#141414]/[0.08] p-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#8C877E]">
                            Concept Challenge
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#141414]/85">
                            {item.challenge}
                          </p>
                        </div>
                        <div className="rounded-[18px] bg-[#FAF8F4] border border-[#141414]/[0.08] p-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#8C877E]">
                            Engineered Solution
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#141414]/85">
                            {item.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Deliverables, Architecture Note & Interactive Modal Trigger */}
                  <div className="px-2.5 sm:px-3 pt-4 pb-2 space-y-4">
                    {item.deliverables?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.deliverables.map((del, dIdx) => (
                          <span
                            key={`${item.id}-del-${dIdx}`}
                            className="inline-flex items-center h-7 px-3 rounded-full bg-[#FAF8F4] border border-[#141414]/10 text-[12px] font-semibold text-[#141414]"
                          >
                            {del}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#141414]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-[12.5px] italic text-[#8C877E]">
                        {item.architectureNote}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141414] text-white px-4 py-2 text-[13px] font-semibold hover:bg-[var(--brand-accent,#FF5A36)] transition-colors shrink-0"
                      >
                        <span>Inspect Concept</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Concept Detail Modal / Drawer */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#141414]/60 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="portfolio-modal-title"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 20, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[760px] max-h-[90vh] overflow-y-auto rounded-[32px] bg-white border border-[#141414]/15 shadow-stage p-5 sm:p-8 space-y-6 my-auto"
            >
              {/* Modal Top Bar with Mandatory Compliance Badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{ backgroundColor: selectedItem.pastelBg }}
                    className="inline-flex items-center rounded-full border border-[#141414]/12 px-3.5 py-1 text-[12px] font-bold text-[#141414]"
                  >
                    {selectedItem.category}
                  </span>

                  {/* MANDATORY COMPLIANCE BADGE INSIDE INTERACTIVE DETAIL MODAL */}
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#FFE27A] px-3.5 py-1 text-[12px] font-bold shadow-badge">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {selectedItem.demoBadge || MANDATORY_DEMO_BADGE}
                    </span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close concept detail modal"
                  className="w-10 h-10 rounded-full bg-[#FAF8F4] border border-[#141414]/12 text-[#141414] inline-flex items-center justify-center hover:bg-[#141414] hover:text-white transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div>
                <h3
                  id="portfolio-modal-title"
                  className="font-display font-bold text-[26px] sm:text-[34px] leading-[1.1] tracking-[-0.03em] text-[#141414]"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4A4640]">
                  {selectedItem.summary}
                </p>
              </div>

              {/* Artwork Stage */}
              <div
                style={{ backgroundColor: selectedItem.pastelBg }}
                className="rounded-[24px] p-4 sm:p-6 border border-[#141414]/10"
              >
                <ConceptMockupArtwork item={selectedItem} variant="modal" />
              </div>

              {/* Full Challenge & Solution Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[22px] bg-[#FAF8F4] border border-[#141414]/10 p-5">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#8C877E]">
                    Conceptual Challenge
                  </p>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#141414]">
                    {selectedItem.challenge}
                  </p>
                </div>
                <div className="rounded-[22px] bg-[#FAF8F4] border border-[#141414]/10 p-5">
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#8C877E]">
                    Architectural Solution
                  </p>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#141414]">
                    {selectedItem.solution}
                  </p>
                </div>
              </div>

              {/* Deliverables & Architecture Note */}
              <div className="rounded-[22px] bg-[#FAF8F4] border border-[#141414]/10 p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#141414]" aria-hidden="true" />
                  <h4 className="font-display font-bold text-[16px] text-[#141414]">
                    Illustrated Deliverables & Patterns
                  </h4>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(selectedItem.deliverables ?? []).map((del, dIdx) => (
                    <li
                      key={`modal-del-${dIdx}`}
                      className="rounded-xl bg-white border border-[#141414]/10 px-3.5 py-2.5 flex items-center gap-2 text-[13px] font-semibold text-[#141414]"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#141414] text-white inline-flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[13px] leading-[1.55] text-[#4A4640] pt-2 border-t border-[#141414]/10">
                  <strong>Compliance Note:</strong> {selectedItem.architectureNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <RollingPillButton
                  label="Scope a Similar Architecture"
                  href="/contact"
                  variant="accent"
                  showTail
                />
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="rounded-full border border-[#141414]/15 px-5 py-2.5 text-sm font-semibold text-[#141414] hover:bg-[#FAF8F4] transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default PortfolioShowcaseSection;
