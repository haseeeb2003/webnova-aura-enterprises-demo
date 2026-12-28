"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Layers,
  Sparkles,
} from "lucide-react";
import type {
  PortfolioItem,
  ServiceArchitectureLayer,
  ServiceFaqEntry,
  ServiceItem,
  ServiceTimelinePhase,
} from "@/types/cms";
import { MANDATORY_DEMO_BADGE } from "@/lib/cms/default-seed";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface InnerServiceDetailViewProps {
  service: ServiceItem;
  allServices: ServiceItem[];
  relatedPortfolio: PortfolioItem[];
  brandName: string;
}

const DEFAULT_FALLBACK_LAYERS: ServiceArchitectureLayer[] = [
  {
    layerCode: "LAYER 01",
    title: "Responsive Editorial Interface",
    description:
      "Fluid mobile-to-desktop layouts (390px to 1440px+), accessible typography, semantic landmarks, and reduced-motion-safe micro-interactions.",
    deliverables: ["Single-H1 Hierarchy", "Zero Overflow", "WCAG Focus Rings"],
    accentBg: "#FFE27A",
  },
  {
    layerCode: "LAYER 02",
    title: "Owner Content & Publishing Studio",
    description:
      "Visual card-based administration allowing non-technical teams to update headlines, imagery, deliverables, and articles without developer lock-in.",
    deliverables: ["Visual CMS Editors", "Instant Live Updates", "1-Click JSON Backup"],
    accentBg: "#CFE3FF",
  },
  {
    layerCode: "LAYER 03",
    title: "Validated Intake & Database Security",
    description:
      "Client and server schema validation, honeypot spam protection, and authenticated Row Level Security guarding stored project enquiries.",
    deliverables: ["Zod Schema Checks", "Protected Inbox", "CSV Export"],
    accentBg: "#FFD0E4",
  },
  {
    layerCode: "LAYER 04",
    title: "Server-Rendered SEO & Edge Delivery",
    description:
      "Live SSR HTML metadata, Open Graph social cards, automatic XML sitemaps, and portable zero-lock-in cloud deployment.",
    deliverables: ["SSR Source Metadata", "Dynamic /sitemap.xml", "Truthful JSON-LD"],
    accentBg: "#CDEFD9",
  },
];

const DEFAULT_FALLBACK_IDEAL_FOR: string[] = [
  "Organizations needing clear digital positioning and fast mobile rendering",
  "Teams seeking direct ownership of routine copy, media, and publishing updates",
  "Businesses prioritizing clean technical SEO landmarks and maintainable architecture",
];

const DEFAULT_FALLBACK_PHASES: ServiceTimelinePhase[] = [
  {
    phase: "Phase 1",
    title: "Architecture & Scope Alignment",
    outcome: "Approved page map, visitor action flows, and concrete deliverables checklist.",
  },
  {
    phase: "Phase 2",
    title: "Responsive System & CMS Build",
    outcome: "Custom responsive interface wired to the authenticated Owner Control Panel.",
  },
  {
    phase: "Phase 3",
    title: "QA Verification & Sovereign Handover",
    outcome: "Verified SSR metadata, backup export archive, and step-by-step owner manual.",
  },
];

export function InnerServiceDetailView({
  service,
  allServices,
  relatedPortfolio,
  brandName,
}: InnerServiceDetailViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const studioName = brandName?.trim() || "Webnova Aura Enterprises";

  const pillTags =
    service.tags && service.tags.length > 0
      ? service.tags
      : (service.deliverables ?? []).slice(0, 3);

  const heroTagline = service.heroTagline?.trim() || service.shortSummary;

  const problemStatement =
    service.problemStatement?.trim() ||
    "Legacy templates and rigid page builders frequently trap growing organizations with sluggish mobile layouts, unclear heading hierarchy, and brittle pages where routine edits require developer intervention.";

  const architectureLayers =
    service.architectureLayers && service.architectureLayers.length > 0
      ? service.architectureLayers
      : DEFAULT_FALLBACK_LAYERS;

  const idealForList =
    service.idealFor && service.idealFor.length > 0
      ? service.idealFor
      : DEFAULT_FALLBACK_IDEAL_FOR;

  const timelinePhases =
    service.timelinePhases && service.timelinePhases.length > 0
      ? service.timelinePhases
      : DEFAULT_FALLBACK_PHASES;

  const serviceFaqs: ServiceFaqEntry[] =
    service.serviceFaqs && service.serviceFaqs.length > 0
      ? service.serviceFaqs
      : [
          {
            question: `How do routine updates work after ${service.title} launches?`,
            answer:
              "Every headline, description, deliverable list, image, and metadata field can be updated directly through the authenticated Owner Control Panel (/admin) with 1-click JSON backup support.",
          },
        ];

  const siblingServices = (allServices ?? []).filter(
    (s) => s.isVisible !== false && s.slug !== service.slug
  );

  const displayedPortfolio = (relatedPortfolio ?? []).slice(0, 2);

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-10 pt-8 pb-16 space-y-20">
      {/* =====================================================================
          A. Breadcrumb & Split Editorial Photo Hero
          ===================================================================== */}
      <section aria-labelledby="service-hero-heading" className="space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium text-[#8C877E]">
            <li>
              <Link
                href="/"
                className="hover:text-[#141414] transition-colors"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#141414]/30 select-none">
              /
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-[#141414] transition-colors"
              >
                Services
              </Link>
            </li>
            <li aria-hidden="true" className="text-[#141414]/30 select-none">
              /
            </li>
            <li
              aria-current="page"
              className="font-semibold text-[#141414] break-words"
            >
              {service.title}
            </li>
          </ol>
        </nav>

        {/* Split Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 min-w-0"
          >
            <div>
              <SpeechBadge
                label={service.stickerText || "Core Capability"}
                bg={service.pastelBg}
              />
            </div>

            <h1
              id="service-hero-heading"
              className="font-display font-bold text-[38px] sm:text-[54px] leading-[1.03] tracking-[-0.035em] text-[#141414] break-words"
            >
              {service.title}
            </h1>

            {heroTagline && (
              <p className="font-display font-semibold text-[18.5px] sm:text-[21px] leading-[1.35] tracking-[-0.02em] text-[#141414]/90">
                {heroTagline}
              </p>
            )}

            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#4A4640]">
              {service.fullDescription || service.shortSummary}
            </p>

            {/* Tag Pills */}
            {pillTags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {pillTags.map((tag, idx) => (
                  <span
                    key={`${service.id}-hero-tag-${idx}`}
                    className="inline-flex items-center rounded-full bg-white border border-[#141414]/12 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#141414] shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <RollingPillButton
                label="Scope This Service"
                href="/contact"
                variant="dark"
                showTail
              />

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#FFFCF3] border border-[#141414]/15 px-5 py-3 text-[14.5px] font-semibold text-[#141414] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>All Services</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Elevated Pastel Stage + Photo + Floating Architectural Spec Sticker */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0"
          >
            <div
              style={{ backgroundColor: service.pastelBg }}
              className="rounded-[32px] p-3 sm:p-4 shadow-stage border border-[#141414]/10 relative"
            >
              {/* Top Stage Bar */}
              <div className="flex items-center justify-between gap-2 px-2 pb-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A36]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/90 border border-[#141414]/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#141414]/20" />
                </div>
                <span className="tnum inline-flex items-center gap-1.5 rounded-full bg-white/85 border border-[#141414]/10 px-3 py-0.5 text-[11px] font-bold tracking-[0.03em] uppercase text-[#141414]">
                  <Layers className="w-3 h-3 text-[#FF5A36]" aria-hidden="true" />
                  <span>{architectureLayers.length}-Layer Spec</span>
                </span>
              </div>

              {/* Main 4:3 Editorial Photo */}
              <div className="relative overflow-hidden rounded-[24px] border border-[#141414]/10 bg-white">
                {service.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={service.imageUrl}
                    alt={`${service.title} — architectural studio showcase`}
                    className="aspect-[4/3] w-full rounded-[24px] object-cover"
                  />
                ) : (
                  <div className="aspect-[4/3] w-full rounded-[24px] bg-[#FAF8F4] p-6 flex flex-col justify-between">
                    <span className="inline-flex self-start rounded-full bg-[#141414] text-white px-3 py-1 text-[11px] font-bold uppercase">
                      {service.stickerText || "Architecture Preview"}
                    </span>
                    <div className="space-y-2.5">
                      <div className="h-3 w-3/4 rounded-full bg-[#141414]" />
                      <div className="h-2.5 w-1/2 rounded-full bg-[#141414]/30" />
                    </div>
                  </div>
                )}

                {/* Floating Architectural Spec Sticker */}
                <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-3.5 sm:left-3.5 sm:right-3.5">
                  <div className="rounded-[18px] bg-white/95 backdrop-blur-md border border-[#141414]/12 px-4 py-3 shadow-badge flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-8 h-8 rounded-xl bg-[#141414] text-[#FFE27A] inline-flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Sparkles className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#8C877E]">
                          Architectural Blueprint
                        </p>
                        <p className="font-display font-bold text-[13.5px] text-[#141414] truncate">
                          SSR Metadata · Visual CMS · Sovereign Ownership
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-[#CDEFD9] border border-[#141414]/12 px-2.5 py-1 text-[11px] font-bold text-[#141414] shrink-0">
                      Owner-Editable
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          B. Operational Problem vs. Structural Solution Card
          ===================================================================== */}
      <section
        aria-labelledby="problem-solution-heading"
        className="rounded-[32px] bg-white border border-[#141414]/10 p-6 sm:p-10 shadow-card"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-10 items-stretch">
          {/* Left: Operational Problem */}
          <div className="rounded-[24px] bg-[#FAF8F4] border border-[#141414]/[0.08] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#141414]/12 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#8C877E]">
                <AlertCircle
                  className="w-3.5 h-3.5 text-[var(--brand-accent,#FF5A36)]"
                  aria-hidden="true"
                />
                <span>Operational Bottleneck</span>
              </span>

              <h2
                id="problem-solution-heading"
                className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.03em] text-[#141414]"
              >
                Why Legacy Approaches Fall Short
              </h2>

              <p className="text-[15.5px] sm:text-[16px] leading-[1.68] text-[#4A4640]">
                {problemStatement}
              </p>
            </div>

            <div className="rounded-[18px] bg-white border border-[#141414]/10 p-4 space-y-1.5">
              <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#141414]">
                The {studioName} Standard
              </p>
              <p className="text-[13.5px] leading-[1.55] text-[#4A4640]">
                Structural layout guardrails and accessibility stay locked in
                clean TypeScript components while routine copy, imagery, and SEO
                remain editable inside your dashboard.
              </p>
            </div>
          </div>

          {/* Right: Structural Solution & Core Deliverables */}
          <div
            style={{ backgroundColor: service.pastelBg }}
            className="rounded-[24px] border border-[#141414]/10 p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#141414]/12 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.05em] text-[#141414]">
                <Check
                  className="w-3.5 h-3.5 text-[var(--brand-accent,#FF5A36)] stroke-[3]"
                  aria-hidden="true"
                />
                <span>Engineered Solution</span>
              </span>

              <h2 className="font-display font-bold text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.03em] text-[#141414]">
                Included Core Deliverables
              </h2>

              <ul className="space-y-3 pt-1">
                {(service.deliverables ?? []).map((item, idx) => (
                  <li
                    key={`${service.id}-core-del-${idx}`}
                    className="rounded-[18px] bg-white/90 border border-[#141414]/10 px-4 py-3.5 flex items-start gap-3 shadow-sm"
                  >
                    <span
                      className="w-6 h-6 rounded-full bg-[var(--brand-accent,#FF5A36)] text-white inline-flex items-center justify-center shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-[14.5px] sm:text-[15px] font-medium leading-[1.5] text-[#141414]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#141414]/10">
              <span className="text-[13px] font-semibold text-[#141414]/80">
                Need a tailored deliverable mix?
              </span>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#141414] underline underline-offset-4 hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
              >
                <span>Request custom scope</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          C. 4-Layer System & Engineering Architecture Blueprint
          ===================================================================== */}
      <section aria-labelledby="architecture-blueprint-heading" className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[680px] space-y-4">
            <SpeechBadge label="System Blueprint" bg={service.pastelBg} />
            <h2
              id="architecture-blueprint-heading"
              className="font-display font-bold text-[32px] sm:text-[44px] leading-[1.06] tracking-[-0.035em] text-[#141414]"
            >
              4-Layer Structural Architecture
            </h2>
          </div>

          <p className="lg:max-w-[440px] text-[15.5px] leading-[1.65] text-[#4A4640]">
            How <strong className="font-semibold text-[#141414]">{studioName}</strong>{" "}
            engineers <strong className="font-semibold text-[#141414]">{service.title}</strong>{" "}
            end-to-end—connecting responsive interface craft, visual owner
            publishing, database security, and server-rendered edge SEO.
          </p>
        </div>

        {/* Visual Layer Flow Connector Bar */}
        <div
          aria-hidden="true"
          className="hidden md:flex items-center justify-between rounded-full bg-white border border-[#141414]/10 px-6 py-3.5 shadow-sm"
        >
          {architectureLayers.map((layer, idx) => (
            <React.Fragment key={`flow-pill-${layer.layerCode}-${idx}`}>
              <div className="inline-flex items-center gap-2.5 min-w-0">
                <span
                  style={{ backgroundColor: layer.accentBg }}
                  className="tnum inline-flex items-center rounded-full border border-[#141414]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#141414] shrink-0"
                >
                  {layer.layerCode}
                </span>
                <span className="text-[13px] font-semibold text-[#141414] truncate max-w-[175px] lg:max-w-none">
                  {layer.title}
                </span>
              </div>
              {idx < architectureLayers.length - 1 && (
                <ArrowRight className="w-4 h-4 text-[#FF5A36] shrink-0 mx-2" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* 2x2 Architectural Blueprint Cards with Connector Arrows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {architectureLayers.map((layer, idx) => {
            const nextLayer = architectureLayers[idx + 1];

            return (
              <motion.article
                key={`${service.id}-layer-${idx}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ backgroundColor: layer.accentBg }}
                className="rounded-[28px] p-6 sm:p-7 border border-[#141414]/12 shadow-card flex flex-col justify-between space-y-6 relative"
              >
                <div className="space-y-4">
                  {/* Layer Code + Visual Connector Indicator */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tnum inline-flex items-center rounded-full bg-[#141414] text-white px-3.5 py-1 text-[11.5px] font-bold tracking-[0.05em] uppercase">
                      {layer.layerCode}
                    </span>

                    {nextLayer ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/80 border border-[#141414]/12 px-3 py-1 text-[11.5px] font-bold text-[#141414]">
                        <span>Feeds {nextLayer.layerCode}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[var(--brand-accent,#FF5A36)]"
                          aria-hidden="true"
                        />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#141414]/10 border border-[#141414]/12 px-3 py-1 text-[11.5px] font-bold text-[#141414]">
                        <span>Production Edge Ready</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-[23px] sm:text-[26px] leading-[1.15] tracking-[-0.03em] text-[#141414]">
                    {layer.title}
                  </h3>

                  <p className="text-[15px] leading-[1.64] text-[#141414]/85">
                    {layer.description}
                  </p>
                </div>

                {/* Layer Deliverable Pills */}
                {layer.deliverables && layer.deliverables.length > 0 && (
                  <div className="pt-4 border-t border-[#141414]/10 flex flex-wrap gap-2">
                    {layer.deliverables.map((pill, pIdx) => (
                      <span
                        key={`${service.id}-layer-${idx}-pill-${pIdx}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#141414]/12 px-3 py-1.5 text-[12px] font-semibold text-[#141414]"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[var(--brand-accent,#FF5A36)]"
                          aria-hidden="true"
                        />
                        <span>{pill}</span>
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          D. Ideal Use-Cases & Step-by-Step Delivery Phases
          ===================================================================== */}
      <section
        aria-labelledby="use-cases-phases-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      >
        {/* Left: Who This Architecture Serves Best */}
        <div className="lg:col-span-5 rounded-[32px] bg-white border border-[#141414]/10 p-6 sm:p-9 shadow-card flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <SpeechBadge label="Best Fit" bg="#FFE27A" />
            <h2
              id="use-cases-phases-heading"
              className="font-display font-bold text-[28px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#141414]"
            >
              Who This Architecture Serves Best
            </h2>

            <ul className="space-y-3 pt-2">
              {idealForList.map((useCase, idx) => (
                <li
                  key={`${service.id}-ideal-${idx}`}
                  className="rounded-[20px] bg-[#FAF8F4] border border-[#141414]/[0.08] p-4 flex items-start gap-3.5"
                >
                  <span
                    className="tnum w-7 h-7 rounded-full bg-[#141414] text-[#FFE27A] text-[12px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-[14.5px] sm:text-[15px] font-medium leading-[1.55] text-[#141414]">
                    {useCase}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[20px] bg-[#FAF8F4] border border-[#141414]/10 p-4 flex items-center justify-between gap-3">
            <span className="text-[13.5px] font-semibold text-[#4A4640]">
              Unsure which architecture fits?
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#141414] hover:text-[var(--brand-accent,#FF5A36)] transition-colors shrink-0"
            >
              <span>Ask the studio</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right: Structured Rollout Phases */}
        <div className="lg:col-span-7 rounded-[32px] bg-white border border-[#141414]/10 p-6 sm:p-9 shadow-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-4">
              <SpeechBadge label="Delivery Milestones" bg="#CFE3FF" />
              <h2 className="font-display font-bold text-[28px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#141414]">
                Structured Rollout Phases
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4] hover:bg-[#141414] hover:text-white border border-[#141414]/12 px-4 py-2 text-[13px] font-semibold text-[#141414] transition-colors"
            >
              <span>Full 4-Stage Process</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ol className="space-y-4 pt-1">
            {timelinePhases.map((step, idx) => (
              <li
                key={`${service.id}-phase-${idx}`}
                className="rounded-[22px] bg-[#FAF8F4] border border-[#141414]/[0.08] p-5 sm:p-6 relative"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        style={{ backgroundColor: service.pastelBg }}
                        className="tnum inline-flex items-center rounded-full border border-[#141414]/15 px-3 py-0.5 text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#141414]"
                      >
                        {step.phase}
                      </span>
                      <h3 className="font-display font-bold text-[19px] sm:text-[21px] leading-[1.2] tracking-[-0.02em] text-[#141414]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-[14.5px] leading-[1.6] text-[#4A4640]">
                      <strong className="font-semibold text-[#141414]">
                        Milestone Outcome:
                      </strong>{" "}
                      {step.outcome}
                    </p>
                  </div>

                  {idx < timelinePhases.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-flex items-center rounded-full bg-white border border-[#141414]/10 px-2.5 py-1 text-[11px] font-bold text-[#8C877E] shrink-0"
                    >
                      Next →
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* =====================================================================
          E. Service-Specific FAQs & Sibling Service Switcher
          ===================================================================== */}
      <section
        aria-labelledby="service-faqs-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Service-Specific FAQs */}
        <div className="lg:col-span-6 rounded-[32px] bg-white border border-[#141414]/10 p-6 sm:p-9 shadow-card space-y-6">
          <div className="space-y-4">
            <SpeechBadge label="Technical Q&A" bg="#FFD0E4" />
            <h2
              id="service-faqs-heading"
              className="font-display font-bold text-[28px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#141414]"
            >
              Service-Specific Questions
            </h2>
          </div>

          <div className="space-y-3">
            {serviceFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              const panelId = `srv-faq-panel-${service.id}-${idx}`;

              return (
                <div
                  key={`${service.id}-faq-${idx}`}
                  className="rounded-[22px] bg-[#FAF8F4] border border-[#141414]/10 overflow-hidden"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-bold text-[16.5px] sm:text-[18px] leading-[1.3] text-[#141414] hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                    >
                      <span>{faq.question}</span>
                      <span
                        className={`w-8 h-8 rounded-full border border-[#141414]/12 inline-flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#141414] text-white"
                            : "bg-white text-[#141414]"
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 pt-1 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#4A4640] border-t border-[#141414]/[0.07]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Sibling Service Switcher */}
        <div className="lg:col-span-6 rounded-[32px] bg-white border border-[#141414]/10 p-6 sm:p-9 shadow-card space-y-6">
          <div className="space-y-4">
            <SpeechBadge label="Explore Capabilities" bg="#CDEFD9" />
            <h2 className="font-display font-bold text-[28px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#141414]">
              Other Studio Architectures
            </h2>
          </div>

          {siblingServices.length === 0 ? (
            <p className="text-[15px] text-[#4A4640]">
              Explore our complete capabilities overview on the{" "}
              <Link
                href="/services"
                className="font-semibold text-[#141414] underline"
              >
                Services page
              </Link>
              .
            </p>
          ) : (
            <div className="space-y-3.5">
              {siblingServices.map((sibling) => (
                <Link
                  key={sibling.id}
                  href={`/services/${sibling.slug}`}
                  className="group block rounded-[22px] p-4 sm:p-5 border border-[#141414]/10 bg-[#FAF8F4] hover:bg-white hover:shadow-card transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <span
                        style={{ backgroundColor: sibling.pastelBg }}
                        className="inline-flex items-center rounded-full border border-[#141414]/12 px-3 py-0.5 text-[11.5px] font-bold text-[#141414]"
                      >
                        {sibling.stickerText || "Architecture Blueprint"}
                      </span>
                      <h3 className="font-display font-bold text-[19px] sm:text-[21px] leading-[1.2] tracking-[-0.02em] text-[#141414] group-hover:text-[var(--brand-accent,#FF5A36)] transition-colors">
                        {sibling.title}
                      </h3>
                      <p className="text-[13.5px] sm:text-[14px] leading-[1.55] text-[#4A4640] line-clamp-2">
                        {sibling.shortSummary}
                      </p>
                    </div>

                    <span
                      className="w-10 h-10 rounded-full bg-white group-hover:bg-[#141414] group-hover:text-white border border-[#141414]/12 text-[#141414] inline-flex items-center justify-center shrink-0 transition-colors mt-1"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          F. Related Fictional Demo Concepts
          ===================================================================== */}
      {displayedPortfolio.length > 0 && (
        <section aria-labelledby="related-concepts-heading" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-4">
              <SpeechBadge label="Concept Showcase" bg="#CFE3FF" />
              <h2
                id="related-concepts-heading"
                className="font-display font-bold text-[30px] sm:text-[42px] leading-[1.06] tracking-[-0.035em] text-[#141414]"
              >
                Related Fictional Demo Concepts
              </h2>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#141414] hover:text-white border border-[#141414]/15 px-5 py-2.5 text-[14px] font-semibold text-[#141414] transition-colors self-start sm:self-auto"
            >
              <span>Explore Full Concept Portfolio</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {displayedPortfolio.map((item) => {
              const demoBadgeLabel = item.demoBadge || MANDATORY_DEMO_BADGE;

              return (
                <article
                  key={item.id}
                  className="rounded-[32px] bg-white border border-[#141414]/10 p-3.5 sm:p-4 shadow-card flex flex-col justify-between group"
                >
                  <div>
                    {/* Pastel Visual Frame with Mandatory Compliance Badge */}
                    <div
                      style={{ backgroundColor: item.pastelBg }}
                      className="rounded-[24px] p-4 sm:p-5 border border-[#141414]/[0.08] space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-white/90 border border-[#141414]/12 px-3 py-1 text-[11.5px] font-bold text-[#141414]">
                          {item.category}
                        </span>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#FFE27A] px-3.5 py-1 text-[11.5px] font-bold tracking-[0.01em] shadow-badge">
                          <Sparkles
                            className="w-3 h-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{demoBadgeLabel}</span>
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-[18px] border border-[#141414]/12 bg-white">
                        {item.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.imageUrl}
                            alt={`${item.title} — ${demoBadgeLabel}`}
                            className="aspect-[16/10] w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                            loading="lazy"
                          />
                        ) : (
                          <div className="aspect-[16/10] w-full bg-[#FAF8F4] p-5 flex flex-col justify-between">
                            <span className="text-[11px] font-bold uppercase text-[#8C877E]">
                              concept://{item.slug}
                            </span>
                            <div className="space-y-2">
                              <div className="h-2.5 w-3/4 rounded-full bg-[#141414]" />
                              <div className="h-2 w-1/2 rounded-full bg-[#141414]/30" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Concept Copy */}
                    <div className="px-2.5 sm:px-3 pt-5 pb-2 space-y-2.5">
                      <h3 className="font-display font-bold text-[22px] sm:text-[25px] leading-[1.16] tracking-[-0.03em] text-[#141414]">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.6] text-[#4A4640]">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  {/* Concept Footer */}
                  <div className="px-2.5 sm:px-3 pt-4 pb-2 space-y-3.5">
                    {item.deliverables && item.deliverables.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.deliverables.map((del, dIdx) => (
                          <span
                            key={`${item.id}-rel-del-${dIdx}`}
                            className="inline-flex items-center h-7 px-3 rounded-full bg-[#FAF8F4] border border-[#141414]/10 text-[12px] font-semibold text-[#141414]"
                          >
                            {del}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#141414]/10 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[12px] italic text-[#8C877E]">
                        {item.architectureNote}
                      </p>
                      <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-1 text-[13px] font-bold text-[#141414] hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                      >
                        <span>Inspect in Portfolio</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export default InnerServiceDetailView;
