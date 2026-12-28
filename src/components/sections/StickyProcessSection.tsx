"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Database,
  FileCode2,
  Globe,
  LayoutGrid,
  Lock,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";
import type { PageContent, ProcessStep } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";

export interface StickyProcessSectionProps {
  pages: PageContent;
  steps: ProcessStep[];
  standalone?: boolean;
}

function ProcessStageDiagram({
  step,
  stepIndex,
}: {
  step: ProcessStep;
  stepIndex: number;
}) {
  const [selectedViewport, setSelectedViewport] = useState<
    "390px" | "810px" | "1440px"
  >("1440px");

  // Stage 01: Sitemap & Deliverable Matrix
  if (stepIndex === 0) {
    return (
      <div className="rounded-[22px] bg-white border border-[#141414]/10 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#141414]/10">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-[#141414]" aria-hidden="true" />
            <span className="text-[12px] font-bold text-[#141414]">
              Page Architecture & Ownership Map
            </span>
          </div>
          <span className="rounded-full bg-[#FFE27A] px-2.5 py-0.5 text-[10.5px] font-bold text-[#141414]">
            Locked Brief
          </span>
        </div>

        {/* Root -> Child Sitemap Tree */}
        <div className="space-y-2.5">
          <div className="rounded-xl bg-[#141414] text-white px-3.5 py-2 flex items-center justify-between text-[12px] font-semibold">
            <span>/ (SSR Public Platform)</span>
            <span className="text-[10.5px] text-[#FFE27A] font-bold">
              JSON-LD + Sitemap
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { route: "/about", tag: "Narrative" },
              { route: "/services", tag: "4 Capabilities" },
              { route: "/portfolio", tag: "Demo Concepts" },
              { route: "/process", tag: "Stages + FAQ" },
              { route: "/contact", tag: "Validated Form" },
              { route: "/admin", tag: "Owner CMS" },
            ].map((node) => (
              <div
                key={node.route}
                className="rounded-xl bg-[#FAF8F4] border border-[#141414]/10 px-3 py-2 flex flex-col justify-between"
              >
                <span className="font-mono text-[11px] font-bold text-[#141414]">
                  {node.route}
                </span>
                <span className="text-[10.5px] text-[#4A4640] mt-0.5">
                  {node.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Stage 02: Interactive Breakpoint & Token System
  if (stepIndex === 1) {
    return (
      <div className="rounded-[22px] bg-white border border-[#141414]/10 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#141414]/10">
          <div className="flex items-center gap-2">
            <MonitorSmartphone
              className="w-4 h-4 text-[#141414]"
              aria-hidden="true"
            />
            <span className="text-[12px] font-bold text-[#141414]">
              Responsive Viewport Simulator
            </span>
          </div>

          <div
            role="group"
            aria-label="Preview responsive breakpoint"
            className="inline-flex items-center rounded-full bg-[#FAF8F4] border border-[#141414]/10 p-0.5"
          >
            {(["390px", "810px", "1440px"] as const).map((vp) => (
              <button
                key={vp}
                type="button"
                onClick={() => setSelectedViewport(vp)}
                aria-pressed={selectedViewport === vp}
                className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold tnum transition-colors ${
                  selectedViewport === vp
                    ? "bg-[#141414] text-white"
                    : "text-[#4A4640] hover:text-[#141414]"
                }`}
              >
                {vp}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[#FAF8F4] border border-[#141414]/[0.08] p-3">
          <div
            className={`mx-auto transition-all duration-300 rounded-lg bg-white border border-[#141414]/12 p-2.5 ${
              selectedViewport === "390px"
                ? "max-w-[180px]"
                : selectedViewport === "810px"
                ? "max-w-[280px]"
                : "max-w-full"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="h-2 w-14 rounded-full bg-[#141414]" />
              <span className="h-3.5 px-2 rounded-full bg-[#FF5A36] text-white text-[8px] font-bold inline-flex items-center">
                CTA
              </span>
            </div>
            <div
              className={`grid gap-1.5 ${
                selectedViewport === "390px"
                  ? "grid-cols-1"
                  : selectedViewport === "810px"
                  ? "grid-cols-2"
                  : "grid-cols-4"
              }`}
            >
              {["#FFE27A", "#CFE3FF", "#FFD0E4", "#CDEFD9"].map((color) => (
                <div
                  key={color}
                  style={{ backgroundColor: color }}
                  className="h-7 rounded-md border border-[#141414]/10"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Stage 03: Full-Stack SSR + RLS Security Pipeline
  if (stepIndex === 2) {
    return (
      <div className="rounded-[22px] bg-white border border-[#141414]/10 p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#141414]/10">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[#141414]" aria-hidden="true" />
            <span className="text-[12px] font-bold text-[#141414]">
              Data Access & Security Boundary
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD0E4] px-2.5 py-0.5 text-[10.5px] font-bold text-[#141414]">
            <Lock className="w-2.5 h-2.5" aria-hidden="true" />
            <span>HttpOnly + RLS</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#FAF8F4] border border-[#141414]/10 p-3">
            <span className="text-[10px] font-bold uppercase text-[#8C877E]">
              Public Visitor
            </span>
            <p className="mt-1 text-[12px] font-bold text-[#141414]">
              SSR Read + Validated POST
            </p>
            <p className="mt-1 text-[11px] text-[#4A4640]">
              Cannot read enquiries or mutate CMS
            </p>
          </div>
          <div className="rounded-xl bg-[#141414] text-white p-3">
            <span className="text-[10px] font-bold uppercase text-[#FFD0E4]">
              Policy Guard
            </span>
            <p className="mt-1 text-[12px] font-bold">
              Zod + RLS Enforcement
            </p>
            <p className="mt-1 text-[11px] text-white/75">
              401/403 blocks unauthorized writes
            </p>
          </div>
          <div className="rounded-xl bg-[#CDEFD9]/55 border border-[#141414]/12 p-3">
            <span className="text-[10px] font-bold uppercase text-[#141414]">
              Owner /admin
            </span>
            <p className="mt-1 text-[12px] font-bold text-[#141414]">
              Full CRUD + SEO + Export
            </p>
            <p className="mt-1 text-[11px] text-[#141414]/80">
              Live HTML source updates
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Stage 04 (or any extra stage): QA & Sovereign Handover Console
  return (
    <div className="rounded-[22px] bg-white border border-[#141414]/10 p-4 sm:p-5 shadow-sm space-y-3">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#141414]/10">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#141414]" aria-hidden="true" />
          <span className="text-[12px] font-bold text-[#141414]">
            Acceptance & Handover Verification
          </span>
        </div>
        <span
          style={{ backgroundColor: step.pastelBg }}
          className="rounded-full px-2.5 py-0.5 text-[10.5px] font-bold text-[#141414]"
        >
          Ready for Transfer
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {[
          "Live HTTPS Routes & Sitemap Verified",
          "Enquiry Persistence & Admin Inbox Tested",
          "Live SSR Meta & JSON-LD Source Checked",
          "1-Click JSON Backup & Owner Manual Included",
        ].map((checkItem) => (
          <div
            key={checkItem}
            className="rounded-xl bg-[#FAF8F4] border border-[#141414]/10 px-3 py-2.5 flex items-center gap-2"
          >
            <CheckCircle2
              className="w-4 h-4 text-[#141414] shrink-0"
              aria-hidden="true"
            />
            <span className="text-[11.5px] font-semibold text-[#141414]">
              {checkItem}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StickyProcessSection({
  pages,
  steps,
  standalone = false,
}: StickyProcessSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const HeadingTag = standalone ? "h1" : "h2";

  const visibleSteps = [...(steps ?? [])]
    .filter((s) => s.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const articleRefs = useRef<(HTMLElement | null)[]>([]);

  const safeIndex =
    visibleSteps.length > 0
      ? Math.min(activeStepIndex, visibleSteps.length - 1)
      : 0;
  const activeStep = visibleSteps[safeIndex];

  useEffect(() => {
    if (visibleSteps.length === 0) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-step-index");
            if (idxAttr !== null) {
              const parsed = Number(idxAttr);
              if (!Number.isNaN(parsed)) {
                setActiveStepIndex(parsed);
              }
            }
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0.25,
      }
    );

    articleRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [visibleSteps.length]);

  const focusStep = (idx: number) => {
    setActiveStepIndex(idx);
    const el = articleRefs.current[idx];
    if (el && typeof window !== "undefined" && window.innerWidth >= 1024) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-white py-20 lg:py-32 px-5 sm:px-10"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[720px]"
        >
          <SpeechBadge label={pages.processBadge} bg="#CDEFD9" />
          <HeadingTag
            id="process-heading"
            className="mt-5 font-display font-bold text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.03] tracking-[-0.035em] text-[#141414]"
          >
            {pages.processHeading}
          </HeadingTag>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-[#4A4640] max-w-[620px]">
            {pages.processSubtitle}
          </p>
        </motion.div>

        {/* 2-Column Buzzy Scroll-Linked Layout */}
        {visibleSteps.length > 0 && activeStep && (
          <div className="mt-14 flex flex-col lg:flex-row items-start gap-10 lg:gap-12">
            {/* Left Column: Step Articles */}
            <div className="w-full lg:w-[44%] space-y-12">
              {visibleSteps.map((step, idx) => {
                const isActive = idx === safeIndex;

                return (
                  <motion.article
                    key={step.id}
                    ref={(el) => {
                      articleRefs.current[idx] = el;
                    }}
                    data-step-index={idx}
                    onViewportEnter={() => setActiveStepIndex(idx)}
                    viewport={{ amount: 0.6, margin: "-20% 0px -30% 0px" }}
                    onClick={() => setActiveStepIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveStepIndex(idx);
                      }
                    }}
                    tabIndex={0}
                    aria-current={isActive ? "step" : undefined}
                    className={`rounded-[28px] p-6 sm:p-8 border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#FAF8F4] border-[#141414]/25 shadow-card"
                        : "bg-white border-[#141414]/10 hover:border-[#141414]/20"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`tnum font-display font-bold text-[28px] sm:text-[34px] leading-none transition-colors ${
                          isActive ? "text-[#141414]" : "text-[#8C877E]"
                        }`}
                      >
                        {step.stepNumber || String(idx + 1).padStart(2, "0")}
                      </span>
                      <SpeechBadge
                        label={step.phasePill}
                        bg={step.pastelBg}
                      />
                    </div>

                    <h3 className="mt-5 font-display font-bold text-[23px] sm:text-[26px] leading-[1.16] tracking-[-0.03em] text-[#141414]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4A4640]">
                      {step.description}
                    </p>

                    {step.checklist?.length > 0 && (
                      <ul className="mt-5 space-y-2.5">
                        {step.checklist.map((item, cIdx) => (
                          <li
                            key={`${step.id}-chk-${cIdx}`}
                            className="flex items-start gap-2.5 text-[14.5px] leading-[1.5] text-[#141414]"
                          >
                            <span
                              className="w-5 h-5 rounded-full bg-[#141414] text-white inline-flex items-center justify-center shrink-0 mt-0.5"
                              aria-hidden="true"
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.article>
                );
              })}
            </div>

            {/* Right Column: Sticky Interactive Architectural Stage */}
            <div className="w-full lg:w-[56%] lg:sticky lg:top-28">
              <div className="rounded-[32px] bg-[#FAF8F4] shadow-stage border border-[#141414]/10 p-7 sm:p-10 min-h-[420px] sm:min-h-[470px] flex flex-col justify-between overflow-hidden relative">
                {/* Top Story-Progress Indicator Bars */}
                <div className="space-y-3">
                  <div
                    role="tablist"
                    aria-label="Delivery process stages"
                    className="flex items-center gap-2"
                  >
                    {visibleSteps.map((s, idx) => {
                      const isCompletedOrActive = idx <= safeIndex;
                      const isCurrent = idx === safeIndex;
                      return (
                        <button
                          key={`bar-${s.id}`}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`Stage ${
                            s.stepNumber || idx + 1
                          }: ${s.title}`}
                          onClick={() => focusStep(idx)}
                          className="group flex-1 py-1.5 focus:outline-none"
                        >
                          <span className="block h-2 w-full rounded-full bg-[#141414]/10 overflow-hidden">
                            <span
                              className={`block h-full rounded-full transition-all duration-300 ${
                                isCurrent
                                  ? "w-full bg-[var(--brand-accent,#FF5A36)]"
                                  : isCompletedOrActive
                                  ? "w-full bg-[#141414]"
                                  : "w-0 bg-[#141414]"
                              }`}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-bold text-[#8C877E]">
                    <span className="tnum">
                      STAGE {activeStep.stepNumber || `0${safeIndex + 1}`} OF{" "}
                      {String(visibleSteps.length).padStart(2, "0")}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#141414]">
                      <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{activeStep.phasePill}</span>
                    </span>
                  </div>
                </div>

                {/* Animated Cross-Fade Stage Scene */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10 }
                    }
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="my-6 space-y-5"
                  >
                    {/* Stage Headline + Floating Pastel Metric Sticker */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <h3 className="font-display font-bold text-[25px] sm:text-[31px] leading-[1.1] tracking-[-0.03em] text-[#141414] max-w-[430px]">
                        {activeStep.stageHeadline}
                      </h3>

                      {activeStep.stageMetricLabel && (
                        <div
                          style={{ backgroundColor: activeStep.pastelBg }}
                          className="self-start sm:rotate-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 border border-[#141414]/15 shadow-badge text-[12.5px] font-bold text-[#141414] shrink-0"
                        >
                          <Sparkles
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{activeStep.stageMetricLabel}</span>
                        </div>
                      )}
                    </div>

                    {/* Interactive Architectural Preview Diagram */}
                    <ProcessStageDiagram
                      step={activeStep}
                      stepIndex={safeIndex}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Stage Highlights */}
                {activeStep.stageHighlights?.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-[#141414]/10">
                    {activeStep.stageHighlights.map((highlight, hIdx) => (
                      <div
                        key={`${activeStep.id}-hl-${hIdx}`}
                        className="rounded-2xl bg-white border border-[#141414]/10 px-3.5 py-2.5 flex items-center gap-2 shadow-sm"
                      >
                        <span
                          style={{ backgroundColor: activeStep.pastelBg }}
                          className="w-2.5 h-2.5 rounded-full border border-[#141414]/20 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-[12.5px] font-semibold text-[#141414] leading-tight">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default StickyProcessSection;
