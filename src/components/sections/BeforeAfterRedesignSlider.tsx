"use client";

import React, { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import type { PageContent } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";

export interface BeforeAfterRedesignSliderProps {
  pages: PageContent;
}

const PRESETS = [
  { label: "Show Legacy Before", value: 86 },
  { label: "50/50 Split", value: 50 },
  { label: "Show Engineered After", value: 14 },
] as const;

const LEGACY_ANTIPATTERNS = [
  {
    title: "Misplaced H2 Paragraphs",
    detail: "Entire body copy blocks wrapped inside broken H2 tags with missing H1.",
  },
  {
    title: "Desktop Overflow on Mobile",
    detail: "Rigid 980px fixed-width table forcing horizontal scrollbars on phones.",
  },
  {
    title: "Hardcoded Uneditable Copy",
    detail: "Routine text edits locked inside scattered source files without a CMS.",
  },
  {
    title: "Missing Metadata",
    detail: "Generic 'Home' tab title, empty meta description, and zero OG tags.",
  },
] as const;

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function BeforeAfterRedesignSlider({
  pages,
}: BeforeAfterRedesignSliderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [splitPos, setSplitPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPos(Math.round(clamp(rawPct, 10, 90)));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    setIsDragging(true);
    updateFromClientX(event.clientX);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic pointer capture errors
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  };

  return (
    <section
      aria-labelledby="before-after-heading"
      className="relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto py-16 lg:py-24 px-5 sm:px-10">
        {/* Header + Quick Preset Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[680px]"
          >
            <SpeechBadge
              label={pages.beforeAfterBadge || "Interactive Redesign Comparison"}
              bg="#CDEFD9"
            />
            <h2
              id="before-after-heading"
              className="mt-5 font-display font-bold text-[32px] sm:text-[44px] lg:text-[50px] leading-[1.05] tracking-[-0.035em] text-[#141414]"
            >
              {pages.beforeAfterHeading ||
                "Drag to compare a cluttered brochure page against an engineered platform."}
            </h2>
            <p className="mt-3.5 text-[15.5px] sm:text-[16px] leading-[1.64] text-[#4A4640]">
              {pages.beforeAfterSubtitle ||
                "Slide the handle across the frame to inspect how clear visual hierarchy, accessible contrast, semantic landmarks, and focused calls-to-action transform visitor comprehension."}
            </p>
          </motion.div>

          {/* Quick Comparison Preset Pills */}
          <div
            role="group"
            aria-label="Comparison split presets"
            className="flex flex-wrap items-center gap-2 shrink-0"
          >
            {PRESETS.map((preset) => {
              const isActive = Math.abs(splitPos - preset.value) <= 3;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSplitPos(preset.value)}
                  aria-pressed={isActive}
                  className={`rounded-full px-4 py-2 text-[13px] font-bold transition-colors ${
                    isActive
                      ? "bg-[#141414] text-white shadow-badge"
                      : "bg-white text-[#141414] border border-[#141414]/15 hover:bg-[#FFFCF3] hover:border-[#141414]/35"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Before / After Comparison Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="min-h-[420px] sm:min-h-[480px] rounded-[32px] relative overflow-hidden select-none border border-[#141414]/15 shadow-stage cursor-ew-resize touch-pan-y bg-[#E3E0D9]"
        >
          {/* ============================================================== */}
          {/* LEFT / BASE LAYER: "BEFORE — Cluttered Legacy Brochure"        */}
          {/* ============================================================== */}
          <div className="absolute inset-0 bg-[#E4E1DA] p-4 sm:p-7 lg:p-9 flex flex-col justify-between">
            {/* Top Legacy Browser Bar & Label */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4A4640] text-white px-3.5 py-1 text-[11.5px] font-bold tracking-[0.01em]">
                  <AlertTriangle
                    className="w-3.5 h-3.5 text-[#FFE27A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>BEFORE — Cluttered Legacy Brochure</span>
                </span>
                <span className="hidden sm:inline-block rounded-md bg-[#D3CFC6] border border-[#141414]/15 px-2.5 py-1 font-mono text-[11px] text-[#4A4640]">
                  &lt;title&gt;Untitled Home_v3&lt;/title&gt;
                </span>
              </div>

              {/* Cramped Legacy Gray Desktop Mockup */}
              <div className="rounded-[20px] bg-[#EFECE6] border border-[#141414]/15 p-3.5 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2 border-b border-[#141414]/12 pb-2.5 text-[11px] text-[#6E6A63]">
                  <span className="font-mono truncate">
                    http://legacy-brochure-template.example/home_final2.html
                  </span>
                  <span className="shrink-0 rounded bg-[#FF5A36]/15 text-[#B43215] px-2 py-0.5 font-bold text-[10px]">
                    4.8MB Uncompressed
                  </span>
                </div>

                {/* Cramped Multi-Column Wall of Text + Overflowing Banner */}
                <div className="grid grid-cols-12 gap-2.5">
                  <div className="col-span-8 rounded-xl bg-[#E2DFD7] border border-dashed border-[#141414]/20 p-3 space-y-2">
                    <div className="inline-block rounded bg-[#D0CCC2] px-2 py-0.5 text-[10px] font-mono font-bold text-[#4A4640]">
                      &lt;h2&gt; Welcome To Our Generic Website Solutions!! &lt;/h2&gt;
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 w-full rounded bg-[#8C877E]/45" />
                      <div className="h-2 w-11/12 rounded bg-[#8C877E]/40" />
                      <div className="h-2 w-full rounded bg-[#8C877E]/35" />
                      <div className="h-2 w-4/5 rounded bg-[#8C877E]/35" />
                    </div>
                    <div className="pt-1 flex items-center gap-1.5 overflow-hidden">
                      <span className="rounded bg-[#8C877E] text-white px-2 py-1 text-[9.5px] font-semibold shrink-0">
                        Click Here
                      </span>
                      <span className="rounded bg-[#C8C4BA] text-[#4A4640] px-2 py-1 text-[9.5px] font-semibold shrink-0">
                        Read PDF Menu
                      </span>
                      <span className="rounded bg-[#C8C4BA] text-[#4A4640] px-2 py-1 text-[9.5px] font-semibold shrink-0">
                        980px Fixed Table →
                      </span>
                    </div>
                  </div>

                  <div className="col-span-4 rounded-xl bg-[#D9D5CC] border border-[#141414]/15 p-2.5 flex flex-col justify-between">
                    <span className="text-[10px] font-bold uppercase text-[#5C5851]">
                      Unlabelled Form
                    </span>
                    <div className="space-y-1.5 my-1.5">
                      <div className="h-4 rounded bg-white/60 border border-[#141414]/15" />
                      <div className="h-4 rounded bg-white/60 border border-[#141414]/15" />
                    </div>
                    <span className="rounded bg-[#7A756D] text-white text-[9.5px] py-1 text-center font-semibold">
                      Submit (Broken)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Structural Anti-Pattern Diagnostic Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-3">
              {LEGACY_ANTIPATTERNS.map((defect) => (
                <div
                  key={defect.title}
                  className="rounded-[16px] bg-[#F5F3EE]/90 border border-[#141414]/15 p-3"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full bg-[#D94A27] shrink-0"
                      aria-hidden="true"
                    />
                    <p className="font-display font-bold text-[12.5px] text-[#141414] leading-tight">
                      {defect.title}
                    </p>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-[1.42] text-[#4A4640]">
                    {defect.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ============================================================== */}
          {/* RIGHT / CLIPPED OVERLAY LAYER: "AFTER — Webnova Aura Platform" */}
          {/* ============================================================== */}
          <div
            style={{ clipPath: `inset(0 0 0 ${splitPos}%)` }}
            className="absolute inset-0 bg-gradient-to-br from-[#FFFCF3] via-[#FAF8F4] to-[#FFE27A]/35 p-4 sm:p-7 lg:p-9 flex flex-col justify-between"
          >
            {/* Top Engineered Header Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] text-white px-3.5 py-1 text-[11.5px] font-bold shadow-badge">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>AFTER — Webnova Aura Platform</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] border border-[#141414]/12 px-3 py-1 text-[11.5px] font-bold text-[#141414]">
                  <span>Clean Single-H1 Hierarchy</span>
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#CDEFD9] px-3.5 py-1 text-[11.5px] font-bold shadow-sm">
                <span
                  className="h-2 w-2 rounded-full bg-[#4ADE80]"
                  aria-hidden="true"
                />
                <span>Live Owner CMS Connected</span>
              </span>
            </div>

            {/* Center Vibrant Engineered Platform Showcase */}
            <div className="my-3 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <div className="lg:col-span-7 rounded-[24px] bg-white border border-[#141414]/12 p-4 sm:p-5 shadow-card flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#CDEFD9] border border-[#141414]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#141414]">
                      95+ Core Web Vitals Architecture
                    </span>
                    <span className="rounded-full bg-[#CFE3FF] border border-[#141414]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#141414]">
                      SSR Metadata + JSON-LD
                    </span>
                  </div>

                  <p className="mt-3 font-display font-bold text-[20px] sm:text-[25px] leading-[1.12] tracking-[-0.03em] text-[#141414]">
                    Clarity-first responsive grid built to convert & stay owner-editable.
                  </p>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4A4640]">
                    Fluid 390px–1440px breakpoints, WCAG AA contrast, validated RLS intake, and instant content updates inside `/admin`.
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-white px-4 py-2 text-[12.5px] font-bold">
                    <span>Explore Architecture</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] border border-[#141414]/12 px-3.5 py-2 text-[12px] font-bold text-[#141414]">
                    <span>0px Mobile Overflow</span>
                  </span>
                </div>
              </div>

              {/* Real Bundled Redesign Photography Card */}
              <div className="lg:col-span-5 rounded-[24px] bg-[#FFE27A] border border-[#141414]/12 p-2.5 shadow-card flex flex-col justify-between">
                <div className="relative h-36 sm:h-44 lg:h-full min-h-[148px] w-full rounded-[18px] overflow-hidden bg-white border border-[#141414]/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/services/redesign-seo.webp"
                    alt="Engineered Webnova Aura responsive redesign and technical SEO interface preview"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bottom 4 Engineered Upgrades Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {[
                { label: "Semantic H1–H3 Landmarks", bg: "#FFE27A" },
                { label: "390px–1440px Fluid UI", bg: "#CFE3FF" },
                { label: "Owner Publishing Studio", bg: "#FFD0E4" },
                { label: "Dynamic SSR SEO & Sitemap", bg: "#CDEFD9" },
              ].map((pill) => (
                <div
                  key={pill.label}
                  style={{ backgroundColor: pill.bg }}
                  className="rounded-[15px] border border-[#141414]/12 px-3 py-2.5 flex items-center gap-2 shadow-sm"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#141414] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[12px] sm:text-[12.5px] font-bold text-[#141414] leading-tight">
                    {pill.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ============================================================== */}
          {/* CRISP VERTICAL DIVIDER LINE + #FF5A36 CIRCULAR < > HANDLE      */}
          {/* ============================================================== */}
          <div
            aria-hidden="true"
            style={{ left: `${splitPos}%` }}
            className="pointer-events-none absolute inset-y-0 z-30 -translate-x-1/2 flex flex-col items-center justify-center"
          >
            <div className="h-full w-[2.5px] bg-white shadow-[0_0_0_1px_rgba(20,20,20,0.2),0_0_20px_rgba(20,20,20,0.28)]" />
            <div
              className={`absolute top-1/2 -translate-y-1/2 h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-[#FF5A36] text-white border-[2.5px] border-white shadow-[0_12px_28px_rgba(20,20,20,0.38)] flex items-center justify-center transition-transform duration-150 motion-reduce:transition-none ${
                isDragging ? "scale-110" : ""
              }`}
            >
              <ChevronLeft className="w-4 h-4 -mr-0.5 stroke-[2.6]" />
              <ChevronRight className="w-4 h-4 -ml-0.5 stroke-[2.6]" />
            </div>
          </div>
        </div>

        {/* Accessible Range Slider Control Bar */}
        <div className="mt-4 rounded-[20px] bg-white/90 backdrop-blur-sm border border-[#141414]/12 px-4 sm:px-6 py-3.5 shadow-card flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
          <span className="text-[12.5px] font-bold text-[#4A4640] shrink-0">
            Engineered After ({100 - splitPos}%)
          </span>

          <input
            type="range"
            min={10}
            max={90}
            value={splitPos}
            onChange={(e) => setSplitPos(Number(e.target.value))}
            aria-label="Compare legacy before layout with engineered Webnova after layout"
            className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-[#EFEDE8] accent-[#FF5A36]"
          />

          <span className="text-[12.5px] font-bold text-[#4A4640] shrink-0">
            Legacy Before ({splitPos}%)
          </span>
        </div>
      </div>
    </section>
  );
}

export default BeforeAfterRedesignSlider;
