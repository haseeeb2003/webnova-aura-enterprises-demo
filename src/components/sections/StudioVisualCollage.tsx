"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Gauge, Layers, ShieldCheck, Sparkles } from "lucide-react";
import type { PageContent } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { AmbientColorCanvas } from "@/components/ui/AmbientColorCanvas";

export interface StudioVisualCollageProps {
  pages: PageContent;
}

const CAPABILITY_TICKER_ITEMS = [
  { label: "Mobile-First 390px–1440px Grids", dot: "#FFE27A" },
  { label: "Owner-Editable Content Studio", dot: "#FF5A36" },
  { label: "Server-Rendered HTML Metadata", dot: "#CFE3FF" },
  { label: "< 120KB WebP Visual Pipeline", dot: "#CDEFD9" },
  { label: "PostgreSQL Row Level Security", dot: "#FFD0E4" },
  { label: "Conversion-Ready Funnel Flows", dot: "#FFE27A" },
  { label: "WCAG AA Contrast & Keyboard Focus", dot: "#CFE3FF" },
  { label: "1-Click JSON Backup & Sovereign Handover", dot: "#CDEFD9" },
] as const;

function TiltedSticker({
  label,
  tiltClass = "-rotate-2",
  dotColor = "#FF5A36",
}: {
  label: string;
  tiltClass?: string;
  dotColor?: string;
}) {
  return (
    <div className={`pointer-events-none select-none ${tiltClass}`}>
      <div className="relative inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11.5px] sm:text-[12px] font-bold tracking-[-0.01em] text-[#141414] shadow-badge border border-[#141414]/12">
        <span
          className="h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: dotColor }}
          aria-hidden="true"
        />
        <span>{label}</span>
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          className="absolute -bottom-[5px] left-4 text-white drop-shadow-[0_1px_0_rgba(20,20,20,0.12)]"
          aria-hidden="true"
        >
          <path d="M0 0H10L3.5 6L0 0Z" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

export function StudioVisualCollage({ pages }: StudioVisualCollageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="studio-collage-heading"
      className="relative overflow-hidden"
    >
      <AmbientColorCanvas variant="section" />

      <div className="max-w-[1200px] mx-auto py-16 lg:py-24 px-5 sm:px-10 relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[680px]"
          >
            <SpeechBadge
              label={pages.studioCollageBadge || "Inside the Craft"}
              bg="#FFE27A"
            />
            <h2
              id="studio-collage-heading"
              className="mt-5 font-display font-bold text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.04] tracking-[-0.035em] text-[#141414]"
            >
              {pages.studioCollageHeading ||
                "Editorial warmth paired with disciplined web architecture."}
            </h2>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:max-w-[420px] text-[15.5px] sm:text-[16px] leading-[1.65] text-[#4A4640]"
          >
            {pages.studioCollageSubtitle ||
              "Every engagement blends expressive visual storytelling, tactile photography, responsive grid precision, and an intuitive owner workspace."}
          </motion.p>
        </div>

        {/* 12-Column Asymmetric Photo & Pastel Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1 (7 cols): Primary Studio Workspace Collage Photography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 rounded-[28px] bg-white p-2.5 border border-[#141414]/10 shadow-card group"
          >
            <div className="relative h-[290px] sm:h-[360px] lg:h-[390px] w-full rounded-[22px] overflow-hidden bg-[#EFEDE8]">
              <div className="absolute top-4 left-4 z-10">
                <TiltedSticker
                  label="Mobile-First 390px–1440px"
                  tiltClass="-rotate-2"
                  dotColor="#FF5A36"
                />
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/studio/workspace-collage.webp"
                alt="Webnova Aura studio workspace collage showcasing responsive layout boards and editorial color tokens"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              {/* Warm Frosted Editorial Caption Bar */}
              <div className="absolute inset-x-3.5 bottom-3.5 rounded-[18px] bg-[#FFFCF3]/92 backdrop-blur-md border border-[#141414]/12 px-4 py-3 flex flex-wrap items-center justify-between gap-2 shadow-sm">
                <div>
                  <p className="font-display font-bold text-[15px] sm:text-[16px] text-[#141414] leading-tight">
                    Structured Interface Choreography
                  </p>
                  <p className="text-[12.5px] text-[#4A4640] mt-0.5">
                    Expressive Framer-grade warmth grounded in semantic HTML landmarks.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#FFE27A] px-3 py-1 text-[11px] font-bold">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>Design + SSR</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 2 (5 cols): Warm Gold (#FFE27A) Owner Studio Highlight + Live Service Photo */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.52,
              delay: prefersReducedMotion ? 0 : 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ backgroundColor: "#FFE27A" }}
            className="md:col-span-5 rounded-[28px] p-5 sm:p-6 border border-[#141414]/10 shadow-card flex flex-col justify-between gap-5 group"
          >
            <div className="relative h-[185px] sm:h-[205px] w-full rounded-[20px] overflow-hidden bg-white/70 border border-[#141414]/12">
              <div className="absolute top-3.5 right-3.5 z-10">
                <TiltedSticker
                  label="Owner-Editable Studio"
                  tiltClass="rotate-2"
                  dotColor="#141414"
                />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/services/business-websites.webp"
                alt="Multi-page business website interface paired with visual owner content controls"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-[#141414]/10 px-3 py-1 text-[11.5px] font-bold text-[#141414]">
                <Layers className="w-3.5 h-3.5 text-[#FF5A36]" aria-hidden="true" />
                <span>Zero Developer Lock-In</span>
              </div>
              <h3 className="mt-3 font-display font-bold text-[22px] sm:text-[24px] leading-[1.14] tracking-[-0.03em] text-[#141414]">
                Update headlines, articles, services & SEO in minutes.
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["Guided Steppers", "Draft & Publish Blog", "1-Click JSON Backup"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-white/75 border border-[#141414]/10 px-2.5 py-1 text-[11.5px] font-semibold text-[#141414]"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Card 3 (4 cols): Sky Blue (#CFE3FF) Responsive Breakpoint Precision Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.52,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ backgroundColor: "#CFE3FF" }}
            className="md:col-span-4 rounded-[28px] p-6 sm:p-7 border border-[#141414]/10 shadow-card flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-[#141414]/12 text-[#141414] shadow-sm">
                <Gauge className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-[#141414] text-white px-3 py-1 text-[11px] font-bold">
                0px Overflow
              </span>
            </div>

            <div>
              <h3 className="font-display font-bold text-[21px] sm:text-[23px] leading-[1.16] tracking-[-0.03em] text-[#141414]">
                Disciplined Breakpoint Engineering
              </h3>
              <p className="mt-2 text-[14px] leading-[1.58] text-[#141414]/80">
                Every layout is verified across 390px mobile, 810px tablet, and 1440px desktop viewports with strict reduced-motion respect.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              {[
                { size: "390px", label: "Mobile" },
                { size: "810px", label: "Tablet" },
                { size: "1440px", label: "Desktop" },
              ].map((bp) => (
                <div
                  key={bp.size}
                  className="rounded-[14px] bg-white/80 border border-[#141414]/10 px-2.5 py-2 text-center"
                >
                  <p className="font-display font-bold text-[13.5px] text-[#141414] tnum">
                    {bp.size}
                  </p>
                  <p className="text-[10.5px] font-semibold text-[#4A4640]">
                    {bp.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4 (4 cols): Tactile Craft Desk Photo Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.52,
              delay: prefersReducedMotion ? 0 : 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="md:col-span-4 rounded-[28px] bg-white p-2.5 border border-[#141414]/10 shadow-card group"
          >
            <div className="relative h-full min-h-[250px] sm:min-h-[275px] w-full rounded-[22px] overflow-hidden bg-[#EFEDE8]">
              <div className="absolute top-3.5 left-3.5 z-10">
                <TiltedSticker
                  label="< 120KB WebP Pipeline"
                  tiltClass="-rotate-1"
                  dotColor="#FF5A36"
                />
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/studio/craft-desk.webp"
                alt="Design craft desk showing tactile typography specimens, color swatches, and lightweight WebP assets"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              <div className="absolute inset-x-3 bottom-3 rounded-[15px] bg-[#141414]/88 backdrop-blur-md text-white px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-semibold">
                  Featherweight Editorial Media
                </span>
                <span className="rounded-full bg-[#CDEFD9] text-[#141414] px-2.5 py-0.5 text-[10.5px] font-bold">
                  Lazy WebP
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 5 (4 cols): Fresh Mint (#CDEFD9) Sovereign Handover & RLS Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.52,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ backgroundColor: "#CDEFD9" }}
            className="md:col-span-4 rounded-[28px] p-6 sm:p-7 border border-[#141414]/10 shadow-card flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-[#141414]/12 text-[#141414] shadow-sm">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-white/85 border border-[#141414]/12 px-3 py-1 text-[11px] font-bold text-[#141414]">
                Supabase RLS
              </span>
            </div>

            <div>
              <h3 className="font-display font-bold text-[21px] sm:text-[23px] leading-[1.16] tracking-[-0.03em] text-[#141414]">
                Sovereign Account Ownership
              </h3>
              <p className="mt-2 text-[14px] leading-[1.58] text-[#141414]/80">
                Your repository, hosting deployments, database security rules, and written operations manual belong directly to your team.
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/services"
                className="inline-flex items-center justify-between w-full rounded-[16px] bg-[#141414] hover:bg-[var(--brand-accent,#FF5A36)] text-white px-4 py-2.5 text-[13px] font-bold transition-colors"
              >
                <span>Inspect 4-Layer Blueprints</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom Horizontal Kinetic Capabilities Ticker */}
        <div
          aria-label="Studio engineering capabilities"
          className="mt-6 rounded-[24px] bg-[#141414] text-white border border-[#141414]/15 py-3.5 px-4 overflow-hidden shadow-card"
        >
          {prefersReducedMotion ? (
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {CAPABILITY_TICKER_ITEMS.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 text-[12.5px] sm:text-[13px] font-semibold text-white/90"
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.dot }}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="relative flex overflow-hidden">
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="flex shrink-0 items-center gap-7 pr-7 whitespace-nowrap"
              >
                {[...CAPABILITY_TICKER_ITEMS, ...CAPABILITY_TICKER_ITEMS].map(
                  (item, index) => (
                    <span
                      key={`${item.label}-${index}`}
                      aria-hidden={index >= CAPABILITY_TICKER_ITEMS.length || undefined}
                      className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[-0.01em] text-white/92"
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.dot }}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                  )
                )}
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default StudioVisualCollage;
