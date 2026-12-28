"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type {
  ContactSettings,
  PageContent,
  PastelSurface,
  PortfolioItem,
} from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface CoralMarqueeCtaProps {
  pages: PageContent;
  contact: ContactSettings;
  portfolio: PortfolioItem[];
}

interface ReelConceptCard {
  id: string;
  title: string;
  category: string;
  pastelBg: PastelSurface;
  imageUrl?: string;
}

const FALLBACK_REEL_CARDS: ReelConceptCard[] = [
  {
    id: "reel-fallback-1",
    title: "AuraClinic Booking UI",
    category: "Business Website",
    pastelBg: "#CFE3FF",
  },
  {
    id: "reel-fallback-2",
    title: "VelvetCart Storefront",
    category: "E-Commerce Concept",
    pastelBg: "#FFD0E4",
  },
  {
    id: "reel-fallback-3",
    title: "MetricFlow B2B Funnel",
    category: "Landing Page & Funnel",
    pastelBg: "#FFE27A",
  },
  {
    id: "reel-fallback-4",
    title: "CivicGrid UX Refactor",
    category: "Redesign & UX",
    pastelBg: "#CDEFD9",
  },
];

function MarqueeConceptCard({ card }: { card: ReelConceptCard }) {
  return (
    <div className="rounded-[22px] bg-white p-2.5 shadow-xl text-[#141414] border border-[#141414]/10 select-none">
      {/* Mini UI Artwork Frame */}
      <div
        style={{ backgroundColor: card.pastelBg }}
        className="rounded-[15px] p-3 border border-[#141414]/[0.08] space-y-2.5"
      >
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#141414]/30" />
          </div>
          <span className="inline-flex items-center rounded-full bg-[#141414] text-[#FFE27A] px-2 py-0.5 text-[9px] font-bold tracking-[0.04em] uppercase">
            DEMO CONCEPT
          </span>
        </div>

        {card.imageUrl ? (
          <div className="h-16 rounded-lg overflow-hidden bg-white border border-[#141414]/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.imageUrl}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="rounded-lg bg-white/90 border border-[#141414]/10 p-2 space-y-1.5">
            <div className="h-2 w-3/4 rounded-full bg-[#141414]" />
            <div className="h-1.5 w-1/2 rounded-full bg-[#141414]/35" />
            <div className="pt-1 flex items-center gap-1">
              <span className="h-3 px-1.5 rounded-full bg-[#FF5A36] text-white text-[7px] font-bold inline-flex items-center">
                UI
              </span>
              <span className="h-3 px-1.5 rounded-full bg-[#FAF8F4] border border-[#141414]/15 text-[7px] font-semibold text-[#141414] inline-flex items-center">
                CMS
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Label */}
      <div className="px-1.5 pt-2.5 pb-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.05em] text-[#8C877E] truncate">
          {card.category}
        </p>
        <p className="font-display font-bold text-[13px] leading-[1.2] tracking-[-0.02em] text-[#141414] mt-0.5 line-clamp-2">
          {card.title}
        </p>
      </div>
    </div>
  );
}

export function CoralMarqueeCta({
  pages,
  contact,
  portfolio,
}: CoralMarqueeCtaProps) {
  const prefersReducedMotion = useReducedMotion();

  const visiblePortfolio = [...(portfolio ?? [])]
    .filter((item) => item.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const baseCards: ReelConceptCard[] =
    visiblePortfolio.length >= 2
      ? visiblePortfolio.map((item) => ({
          id: item.id,
          title: item.title,
          category: item.category,
          pastelBg: item.pastelBg,
          imageUrl: item.imageUrl,
        }))
      : FALLBACK_REEL_CARDS;

  // Ensure enough cards per column so seamless 50% loop fills 460px height comfortably
  const normalizedCards =
    baseCards.length < 4 ? [...baseCards, ...baseCards] : baseCards;

  const colASource = normalizedCards;
  const colBSource = [
    ...normalizedCards.slice(Math.ceil(normalizedCards.length / 2)),
    ...normalizedCards.slice(0, Math.ceil(normalizedCards.length / 2)),
  ];

  // Duplicate twice for seamless 0% <-> -50% infinite CSS marquee
  const colATrack = [...colASource, ...colASource];
  const colBTrack = [...colBSource, ...colBSource];

  return (
    <section
      id="call"
      aria-labelledby="cta-heading"
      className="px-4 sm:px-10 py-10 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto relative">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[40px] bg-[var(--brand-accent,#FF5A36)] text-white relative overflow-hidden min-h-[540px] grid grid-cols-1 lg:grid-cols-12 items-center p-4 sm:p-6 shadow-stage"
        >
          {/* Inner Decorative Hairline Ring */}
          <div
            className="pointer-events-none absolute inset-3.5 rounded-[28px] border border-white/20 z-20"
            aria-hidden="true"
          />

          {/* Left Copy Column */}
          <div className="lg:col-span-7 p-6 sm:p-12 z-10 relative">
            <SpeechBadge
              label={pages.ctaBadge}
              bg="#FFFFFF"
              dotColor="#FF5A36"
            />

            <h2
              id="cta-heading"
              className="mt-6 font-display text-[36px] sm:text-[52px] font-bold leading-[1.02] tracking-[-0.035em] text-white"
            >
              {pages.ctaHeading}
            </h2>

            <p className="mt-4 text-[16.5px] sm:text-[18px] leading-[1.6] text-white/90 max-w-[540px]">
              {pages.ctaSubtitle}
            </p>

            <div className="mt-8">
              <RollingPillButton
                label={pages.ctaButtonLabel}
                href="/contact"
                variant="white"
                showTail
              />
            </div>

            <div className="border-t border-white/20 mt-8 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="min-w-0">
                <p className="text-white/75 text-[12.5px] font-semibold">
                  Write (Demo Placeholder):
                </p>
                <p className="font-display font-bold text-white text-[15px] mt-0.5 break-words">
                  {contact.publicEmail}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-white/75 text-[12.5px] font-semibold">
                  Call (Demo Placeholder):
                </p>
                <p className="font-display font-bold text-white text-[15px] mt-0.5 break-words">
                  {contact.publicPhone}
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Ticker: -6deg Dual-Column Vertical Marquee */}
          <div
            className="lg:col-span-5 h-[460px] overflow-hidden relative hidden md:block z-10 px-4"
            aria-hidden="true"
          >
            {/* Soft top & bottom coral gradient fade masks */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[var(--brand-accent,#FF5A36)] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--brand-accent,#FF5A36)] to-transparent z-10" />

            <div className="max-w-[430px] mx-auto h-full grid grid-cols-2 gap-3.5 -rotate-6 scale-[1.02] origin-center">
              {/* Column 1: Marquee Up */}
              <div className="overflow-hidden">
                <div className="animate-marquee-up flex flex-col gap-3.5 pb-3.5">
                  {colATrack.map((card, idx) => (
                    <MarqueeConceptCard
                      key={`colA-${card.id}-${idx}`}
                      card={card}
                    />
                  ))}
                </div>
              </div>

              {/* Column 2: Marquee Down */}
              <div className="overflow-hidden">
                <div className="animate-marquee-down flex flex-col gap-3.5 pb-3.5">
                  {colBTrack.map((card, idx) => (
                    <MarqueeConceptCard
                      key={`colB-${card.id}-${idx}`}
                      card={card}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CoralMarqueeCta;
