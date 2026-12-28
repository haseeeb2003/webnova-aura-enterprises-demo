"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, ArrowUpRight } from "lucide-react";
import type { PageContent, ServiceItem } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface ServicesBentoSectionProps {
  pages: PageContent;
  services: ServiceItem[];
  standalone?: boolean;
}

function ServiceArchitectureVector({
  theme,
}: {
  theme: ServiceItem["visualTheme"];
}) {
  if (theme === "websites") {
    return (
      <div
        className="w-full h-full p-4 pt-12 flex flex-col justify-end select-none"
        aria-hidden="true"
      >
        <div className="w-full rounded-[15px] bg-white border border-[#141414]/12 shadow-sm p-3 space-y-2.5">
          {/* Browser chrome */}
          <div className="flex items-center justify-between border-b border-[#141414]/10 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FF5A36]" />
              <span className="w-2 h-2 rounded-full bg-[#FFE27A] border border-[#141414]/20" />
              <span className="w-2 h-2 rounded-full bg-[#CDEFD9] border border-[#141414]/20" />
            </div>
            <span className="rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-2 py-0.5 text-[9px] font-bold text-[#141414]">
              SSR + CMS
            </span>
          </div>
          {/* Wireframe hero + 3-page cards */}
          <div className="rounded-lg bg-[#FAF8F4] p-2.5 border border-[#141414]/[0.07]">
            <div className="h-2 w-2/3 rounded-full bg-[#141414]" />
            <div className="h-1.5 w-5/6 rounded-full bg-[#141414]/25 mt-1.5" />
            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-4 px-2 rounded-full bg-[#FF5A36] text-white text-[8px] font-bold inline-flex items-center">
                Enquire
              </span>
              <span className="h-4 px-2 rounded-full bg-white border border-[#141414]/15 text-[8px] font-semibold text-[#141414] inline-flex items-center">
                Editable
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-7 rounded-md bg-[#FFE27A]/65 border border-[#141414]/10 p-1.5">
              <div className="h-1.5 w-3/4 rounded-full bg-[#141414]/70" />
            </div>
            <div className="h-7 rounded-md bg-[#CFE3FF]/65 border border-[#141414]/10 p-1.5">
              <div className="h-1.5 w-2/3 rounded-full bg-[#141414]/70" />
            </div>
            <div className="h-7 rounded-md bg-[#CDEFD9]/70 border border-[#141414]/10 p-1.5">
              <div className="h-1.5 w-4/5 rounded-full bg-[#141414]/70" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "funnels") {
    return (
      <div
        className="w-full h-full p-4 pt-12 flex flex-col justify-end select-none"
        aria-hidden="true"
      >
        <div className="w-full rounded-[15px] bg-white border border-[#141414]/12 shadow-sm p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#8C877E]">
              Lead Flow Stage
            </span>
            <span className="rounded-full bg-[#141414] text-white px-2 py-0.5 text-[8.5px] font-bold">
              Fast Mobile UI
            </span>
          </div>
          {/* Funnel progression tiers */}
          <div className="space-y-1.5 pt-0.5">
            <div className="w-full rounded-lg bg-[#CFE3FF]/70 border border-[#141414]/10 px-2.5 py-1.5 flex items-center justify-between">
              <span className="text-[9.5px] font-bold text-[#141414]">
                1. Message-Matched Value Prop
              </span>
              <span className="w-2 h-2 rounded-full bg-[#141414]" />
            </div>
            <div className="w-[90%] mx-auto rounded-lg bg-[#FFE27A]/75 border border-[#141414]/10 px-2.5 py-1.5 flex items-center justify-between">
              <span className="text-[9.5px] font-bold text-[#141414]">
                2. Proof & FAQ Clarity
              </span>
              <span className="w-2 h-2 rounded-full bg-[#141414]" />
            </div>
            <div className="w-[80%] mx-auto rounded-lg bg-[#FF5A36] text-white px-2.5 py-1.5 flex items-center justify-between shadow-sm">
              <span className="text-[9.5px] font-bold">
                3. Validated Brief Intake
              </span>
              <span className="text-[9px] font-bold">→</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "ecommerce") {
    return (
      <div
        className="w-full h-full p-4 pt-12 flex flex-col justify-end select-none"
        aria-hidden="true"
      >
        <div className="w-full rounded-[15px] bg-white border border-[#141414]/12 shadow-sm p-3 space-y-2">
          {/* Category pills */}
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1">
              <span className="rounded-full bg-[#141414] text-white px-2 py-0.5 text-[8.5px] font-bold">
                All
              </span>
              <span className="rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-2 py-0.5 text-[8.5px] font-semibold text-[#141414]">
                Catalog
              </span>
              <span className="rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-2 py-0.5 text-[8.5px] font-semibold text-[#141414]">
                Specs
              </span>
            </div>
            <span className="h-4 px-1.5 rounded-full bg-[#FFD0E4] border border-[#141414]/10 text-[8.5px] font-bold text-[#141414] inline-flex items-center">
              Bag (2)
            </span>
          </div>
          {/* Product cards */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-[#FAF8F4] border border-[#141414]/10 p-2 space-y-1.5">
              <div className="h-10 rounded-lg bg-[#FFD0E4]/75 border border-[#141414]/10 flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-white/90 border border-[#141414]/15" />
              </div>
              <div className="h-1.5 w-3/4 rounded-full bg-[#141414]" />
              <div className="flex items-center justify-between">
                <span className="text-[8.5px] font-bold text-[#4A4640]">
                  Spec Ready
                </span>
                <span className="w-3.5 h-3.5 rounded-full bg-[#141414] text-white text-[8px] inline-flex items-center justify-center font-bold">
                  +
                </span>
              </div>
            </div>
            <div className="rounded-xl bg-[#FAF8F4] border border-[#141414]/10 p-2 space-y-1.5">
              <div className="h-10 rounded-lg bg-[#FFE27A]/75 border border-[#141414]/10 flex items-center justify-center">
                <div className="w-5 h-5 rounded-md bg-white/90 border border-[#141414]/15" />
              </div>
              <div className="h-1.5 w-2/3 rounded-full bg-[#141414]" />
              <div className="flex items-center justify-between">
                <span className="text-[8.5px] font-bold text-[#4A4640]">
                  Clear Policy
                </span>
                <span className="w-3.5 h-3.5 rounded-full bg-[#FF5A36] text-white text-[8px] inline-flex items-center justify-center font-bold">
                  +
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // "redesign" or "custom"
  return (
    <div
      className="w-full h-full p-4 pt-12 flex flex-col justify-end select-none"
      aria-hidden="true"
    >
      <div className="w-full rounded-[15px] bg-white border border-[#141414]/12 shadow-sm p-3 space-y-2">
        <div className="flex items-center justify-between border-b border-[#141414]/10 pb-1.5">
          <span className="text-[9px] font-bold text-[#141414]">
            Semantic & UX Audit
          </span>
          <span className="rounded-full bg-[#CDEFD9] border border-[#141414]/15 px-2 py-0.5 text-[8.5px] font-bold text-[#141414]">
            0px Overflow
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-[#FAF8F4] border border-dashed border-[#141414]/20 p-2 opacity-75">
            <span className="text-[8px] font-bold uppercase text-[#8C877E]">
              Legacy
            </span>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-full rounded-full bg-[#141414]/20" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#141414]/20" />
              <div className="h-3 w-2/3 rounded bg-[#FF5A36]/20 mt-1" />
            </div>
          </div>
          <div className="rounded-lg bg-[#CDEFD9]/55 border border-[#141414]/15 p-2">
            <span className="text-[8px] font-bold uppercase text-[#141414]">
              Rebuilt H1–H3
            </span>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-4/5 rounded-full bg-[#141414]" />
              <div className="h-1.5 w-full rounded-full bg-[#141414]/45" />
              <div className="h-3 w-3/4 rounded-full bg-[#141414] mt-1 flex items-center justify-center">
                <span className="text-[7px] font-bold text-white">SEO + CMS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesBentoSection({
  pages,
  services,
  standalone = false,
}: ServicesBentoSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const HeadingTag = standalone ? "h1" : "h2";

  const visibleServices = [...(services ?? [])]
    .filter((s) => s.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const isCardExpanded = (id: string) => {
    if (id in expandedIds) return expandedIds[id];
    return standalone;
  };

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !isCardExpanded(id),
    }));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-20 lg:py-32 px-5 sm:px-10 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Buzzy Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[660px]"
          >
            <SpeechBadge label={pages.servicesBadge} bg="#FFE27A" />
            <HeadingTag
              id="services-heading"
              className="mt-5 font-display font-bold text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.03] tracking-[-0.035em] text-[#141414]"
            >
              {pages.servicesHeading}
            </HeadingTag>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:max-w-[420px] space-y-5"
          >
            <p className="text-[16px] leading-[1.65] text-[#4A4640]">
              {pages.servicesSubtitle}
            </p>
            <div>
              <RollingPillButton
                label="Request a Scope"
                href="/contact"
                variant="dark"
                showTail
              />
            </div>
          </motion.div>
        </div>

        {/* 4-Column Responsive Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleServices.map((service, idx) => {
            const expanded = isCardExpanded(service.id);
            const pillTags =
              service.tags && service.tags.length > 0
                ? service.tags
                : (service.deliverables ?? []).slice(0, 3);

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ backgroundColor: service.pastelBg }}
                className="group rounded-[28px] p-2.5 flex flex-col justify-between shadow-card transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 origin-bottom"
              >
                <div>
                  {/* Top Media / Illustration Frame */}
                  <div className="aspect-[1/0.86] rounded-[19px] overflow-hidden bg-white/55 relative border border-[#141414]/[0.08]">
                    {/* Buzzy Tilted -2deg White Speech-Bubble Sticker Overlay */}
                    {service.stickerText && (
                      <div className="absolute top-3.5 left-3.5 z-10 -rotate-2 pointer-events-none">
                        <div className="relative inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold tracking-[-0.01em] text-[#141414] shadow-badge border border-[#141414]/10">
                          <span
                            className="w-2 h-2 rounded-full bg-[var(--brand-accent,#FF5A36)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{service.stickerText}</span>
                          {/* Speech bubble pointer tail */}
                          <svg
                            width="9"
                            height="6"
                            viewBox="0 0 9 6"
                            fill="none"
                            className="absolute -bottom-[5px] left-3.5 text-white drop-shadow-[0_1px_0_rgba(20,20,20,0.1)]"
                            aria-hidden="true"
                          >
                            <path d="M0 0H9L3 6L0 0Z" fill="currentColor" />
                          </svg>
                        </div>
                      </div>
                    )}

                    {/* Owner Uploaded / Bundled WebP Image OR Bespoke Architectural UI Vector Preview */}
                    <div className="w-full h-full group-hover:scale-[1.07] transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                      {service.imageUrl?.trim() ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={service.imageUrl}
                          alt={`${service.title} — ${service.stickerText || "Webnova Service Architecture"}`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <ServiceArchitectureVector theme={service.visualTheme} />
                      )}
                    </div>
                  </div>

                  {/* Middle Copy */}
                  <div className="px-3 pt-5 pb-2">
                    <h3 className="font-display text-[22px] font-bold leading-[1.16] tracking-[-0.03em] text-[#141414]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#141414]/80">
                      {service.shortSummary}
                    </p>

                    {/* Expandable Full Description & Itemized Deliverables Checklist */}
                    <div className="mt-3.5">
                      <button
                        type="button"
                        onClick={() => toggleCard(service.id)}
                        aria-expanded={expanded}
                        aria-controls={`service-details-${service.id}`}
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141414] hover:opacity-75 transition-opacity"
                      >
                        <span>
                          {expanded ? "Hide full deliverables" : "View deliverables"}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            expanded ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            id={`service-details-${service.id}`}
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
                            transition={{
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-[#141414]/12 space-y-3">
                              {service.fullDescription && (
                                <p className="text-[13.5px] leading-[1.58] text-[#141414]/85">
                                  {service.fullDescription}
                                </p>
                              )}

                              {service.deliverables?.length > 0 && (
                                <ul className="space-y-2">
                                  {service.deliverables.map((del, dIdx) => (
                                    <li
                                      key={`${service.id}-del-${dIdx}`}
                                      className="flex items-start gap-2 text-[13px] leading-[1.45] text-[#141414]"
                                    >
                                      <span
                                        className="w-4 h-4 rounded-full bg-[#141414] text-white inline-flex items-center justify-center shrink-0 mt-0.5"
                                        aria-hidden="true"
                                      >
                                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                                      </span>
                                      <span>{del}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}

                              <div className="pt-1">
                                <Link
                                  href="/contact"
                                  className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#141414] underline underline-offset-4 hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                                >
                                  <span>Enquire about this capability</span>
                                  <ArrowUpRight
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Bottom Frosted Deliverable Pill Tags + Prominent Inner Service Architecture CTA */}
                <div className="px-2.5 pb-2 pt-4 space-y-3">
                  <div className="flex flex-wrap gap-1.5 px-0.5">
                    {pillTags.map((tag, tIdx) => (
                      <span
                        key={`${service.id}-tag-${tIdx}`}
                        className="inline-flex items-center h-7 px-3 rounded-full bg-white/70 border border-[#141414]/10 text-[12px] font-semibold text-[#141414]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className="w-full inline-flex items-center justify-center rounded-[16px] bg-[#141414] hover:bg-[var(--brand-accent,#FF5A36)] text-white px-3.5 py-2.5 text-[13px] font-bold tracking-[-0.01em] shadow-badge transition-colors duration-200"
                  >
                    <span>Explore Service Architecture →</span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesBentoSection;
