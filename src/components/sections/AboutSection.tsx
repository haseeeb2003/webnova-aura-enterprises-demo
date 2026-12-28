"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  Gauge,
  KeyRound,
  ShieldCheck,
  Info,
  Layers,
  Lock,
  SearchCheck,
  Smartphone,
} from "lucide-react";
import type { BrandSettings, PageContent, PastelSurface } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface AboutSectionProps {
  brand: BrandSettings;
  pages: PageContent;
  standalone?: boolean;
}

const FALLBACK_PASTELS: PastelSurface[] = [
  "#FFE27A",
  "#CFE3FF",
  "#FFD0E4",
  "#CDEFD9",
];

const PRINCIPLE_ICONS = [Compass, Gauge, KeyRound, ShieldCheck];

const ARCHITECTURE_PILLARS = [
  {
    icon: Smartphone,
    label: "Responsive Breakpoints",
    detail: "Mobile-first grids tuned for 390px, 810px & 1440px viewports",
  },
  {
    icon: Layers,
    label: "Editable Owner CMS",
    detail: "Routine copy, cards, FAQs & SEO managed without code tickets",
  },
  {
    icon: Lock,
    label: "Row Level Security",
    detail: "Authenticated admin controls & protected enquiry persistence",
  },
  {
    icon: SearchCheck,
    label: "Technical SEO Foundations",
    detail: "SSR metadata, clean URL hierarchy, sitemap.xml & JSON-LD",
  },
];

export function AboutSection({
  brand,
  pages,
  standalone = false,
}: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const HeadingTag = standalone ? "h1" : "h2";

  const principles = pages.aboutPrinciples ?? [];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAF8F4] py-20 lg:py-32 px-5 sm:px-10 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Top Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[880px]"
        >
          <SpeechBadge label={pages.aboutBadge} bg="#FFE27A" />
          <HeadingTag
            id="about-heading"
            className="mt-5 font-display font-bold text-[36px] sm:text-[50px] lg:text-[58px] leading-[1.03] tracking-[-0.035em] text-[#141414]"
          >
            {pages.aboutHeading}
          </HeadingTag>
        </motion.div>

        {/* Two-Column Editorial Narrative + Architectural Spec Card */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[19px] sm:text-[22px] font-medium leading-[1.48] tracking-[-0.015em] text-[#141414]">
              {pages.aboutLead}
            </p>

            {/* Studio Architecture Spec Card (Zero fabricated metrics, years, or headcount) */}
            <div className="rounded-[28px] bg-white border border-[#141414]/10 p-6 sm:p-7 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#141414]/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-[var(--brand-accent,#FF5A36)] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-display font-bold text-[15px] tracking-[-0.02em] text-[#141414] truncate">
                    {brand.officialName}
                  </span>
                </div>
                <span className="inline-flex items-center rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-3 py-1 text-[11.5px] font-semibold text-[#4A4640]">
                  Engineering Standards
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ARCHITECTURE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="rounded-[18px] bg-[#FAF8F4] border border-[#141414]/[0.07] p-3.5 flex items-start gap-3"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#141414] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display font-bold text-[13.5px] leading-snug text-[#141414]">
                          {pillar.label}
                        </p>
                        <p className="text-[12.5px] leading-[1.45] text-[#4A4640] mt-0.5">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5 lg:pt-1"
          >
            <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#4A4640]">
              {pages.aboutParagraph1}
            </p>
            <p className="text-[16px] sm:text-[17px] leading-[1.72] text-[#4A4640]">
              {pages.aboutParagraph2}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <RollingPillButton
                label="Explore Core Services"
                href="/services"
                variant="dark"
                showTail
              />
              <RollingPillButton
                label="Inspect 4-Stage Process"
                href="/process"
                variant="outline"
              />
            </div>
          </motion.div>
        </div>

        {/* 4-Card Principles Grid */}
        {principles.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between gap-4 mb-6">
              <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#8C877E]">
                Operating Principles
              </p>
              <span
                className="hidden sm:block h-px flex-1 bg-[#141414]/10 max-w-[760px]"
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {principles.map((principle, idx) => {
                const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
                const bg =
                  principle.pastelBg ||
                  FALLBACK_PASTELS[idx % FALLBACK_PASTELS.length];

                return (
                  <motion.article
                    key={`${principle.title}-${idx}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 24 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: prefersReducedMotion ? 0 : idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ backgroundColor: bg }}
                    className="rounded-[28px] p-7 shadow-card flex flex-col justify-between min-h-[238px] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center justify-center h-7 px-3 rounded-full bg-white/75 border border-[#141414]/10 text-[12px] font-bold tnum text-[#141414]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="w-10 h-10 rounded-2xl bg-[#141414] text-white inline-flex items-center justify-center shadow-sm">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3 className="font-display font-bold text-[21px] leading-[1.16] tracking-[-0.025em] text-[#141414]">
                        {principle.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#141414]/80">
                        {principle.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {/* Clear, Honest Demo Disclaimer Callout Banner */}
        {pages.aboutDemoDisclaimer && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            role="note"
            aria-label="Demonstration status disclosure"
            className="mt-10 rounded-[24px] bg-white border border-[#141414]/12 p-5 sm:p-6 shadow-card flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#FFE27A] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.06em] shrink-0">
              <Info className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Transparent Demo Notice</span>
            </div>
            <p className="text-[14.5px] leading-[1.6] text-[#4A4640]">
              {pages.aboutDemoDisclaimer}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default AboutSection;
