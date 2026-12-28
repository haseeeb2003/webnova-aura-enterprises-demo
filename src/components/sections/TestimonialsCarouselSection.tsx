"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { PageContent, TestimonialItem } from "@/types/cms";
import { MANDATORY_SAMPLE_TESTIMONIAL_BADGE } from "@/lib/cms/default-seed";
import { SpeechBadge } from "@/components/ui/SpeechBadge";

export interface TestimonialsCarouselSectionProps {
  pages: PageContent;
  testimonials: TestimonialItem[];
}

export function TestimonialsCarouselSection({
  pages,
  testimonials,
}: TestimonialsCarouselSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  if (!pages.showTestimonialsSection || !testimonials || testimonials.length === 0) {
    return null;
  }

  const visibleTestimonials = [...testimonials]
    .filter((item) => item.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  if (visibleTestimonials.length === 0) {
    return null;
  }

  const total = visibleTestimonials.length;
  const safeIndex = ((activeIndex % total) + total) % total;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <section
      id="testimonials-preview"
      aria-labelledby="testimonials-heading"
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto py-16 lg:py-24 px-5 sm:px-10">
        {/* Buzzy Editorial Header + Prev/Next Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[680px]"
          >
            <SpeechBadge
              label={pages.testimonialsBadge || "Feedback Module Preview"}
              bg="#FFD0E4"
            />
            <h2
              id="testimonials-heading"
              className="mt-5 font-display font-bold text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.04] tracking-[-0.035em] text-[#141414]"
            >
              {pages.testimonialsHeading ||
                "How your future client stories will shine on launch day."}
            </h2>
            <p className="mt-3.5 text-[15.5px] sm:text-[16px] leading-[1.64] text-[#4A4640]">
              {pages.testimonialsSubtitle}
            </p>
          </motion.div>

          {/* Carousel Prev / Next Controls */}
          {total > 1 && (
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="mr-1 text-[13px] font-bold text-[#4A4640] tnum">
                0{safeIndex + 1} / 0{total}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous sample testimonial card"
                className="h-11 w-11 rounded-full bg-white border border-[#141414]/15 text-[#141414] inline-flex items-center justify-center hover:bg-[#141414] hover:text-white transition-colors shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next sample testimonial card"
                className="h-11 w-11 rounded-full bg-[#141414] text-white inline-flex items-center justify-center hover:bg-[var(--brand-accent,#FF5A36)] transition-colors shadow-badge"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Clear Honesty Disclaimer Pill Banner */}
        {pages.testimonialsDisclaimer && (
          <div
            role="note"
            aria-label="Sample testimonial placeholder disclosure"
            className="mt-7 rounded-[22px] bg-white border border-[#141414]/12 px-5 py-3.5 shadow-card flex flex-col sm:flex-row items-start sm:items-center gap-3"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#FFE27A] px-3.5 py-1 text-[11.5px] font-bold shrink-0">
              <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{MANDATORY_SAMPLE_TESTIMONIAL_BADGE}</span>
            </span>
            <p className="text-[13.5px] sm:text-[14px] leading-[1.55] text-[#4A4640]">
              {pages.testimonialsDisclaimer}
            </p>
          </div>
        )}

        {/* Responsive Editorial Cards & Interactive Carousel (Single Unified DOM List) */}
        <div className="mt-10 overflow-hidden lg:overflow-visible rounded-[32px] lg:rounded-none">
          <div
            style={
              {
                "--carousel-offset": `-${safeIndex * 100}%`,
              } as React.CSSProperties
            }
            className="flex translate-x-[var(--carousel-offset)] lg:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:grid lg:grid-cols-3 lg:gap-6 items-stretch"
          >
            {visibleTestimonials.map((item, idx) => {
              const isFocused = idx === safeIndex;
              const badgeText =
                item.sampleBadge || MANDATORY_SAMPLE_TESTIMONIAL_BADGE;

              return (
                <motion.article
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setActiveIndex(idx)}
                  style={{ backgroundColor: item.pastelBg }}
                  className={`w-full shrink-0 lg:w-auto rounded-[30px] p-7 sm:p-9 shadow-card flex flex-col justify-between gap-7 cursor-pointer transition-all duration-300 motion-reduce:transition-none ${
                    isFocused
                      ? "border border-[#141414]/15 lg:ring-2 lg:ring-[#141414] lg:-translate-y-1.5 motion-reduce:translate-y-0"
                      : "border border-[#141414]/10 lg:opacity-90 hover:opacity-100 lg:hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-2.5">
                      <span className="inline-flex items-center rounded-full bg-[#141414] text-[#FFE27A] px-3.5 py-1.5 text-[11px] sm:text-[11.5px] font-bold leading-snug shadow-badge">
                        {badgeText}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/75 border border-[#141414]/10 text-[#141414]"
                      >
                        <Quote className="w-4 h-4" />
                      </span>
                    </div>

                    <blockquote className="font-serif italic text-[21px] sm:text-[25px] leading-[1.4] text-[#141414]">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <div className="pt-5 border-t border-[#141414]/12 space-y-3.5">
                    <div className="flex items-center gap-3.5">
                      {item.avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.avatarUrl}
                          alt={`${item.authorName} fictional demo portrait`}
                          width={48}
                          height={48}
                          loading="lazy"
                          className="h-12 w-12 rounded-full object-cover border border-[#141414]/15 bg-white shrink-0"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="h-12 w-12 rounded-full bg-white border border-[#141414]/15 inline-flex items-center justify-center font-display font-bold text-[16px] text-[#141414] shrink-0"
                        >
                          {item.authorName.slice(0, 2).toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="font-display font-bold text-[15.5px] text-[#141414] leading-tight">
                          {item.authorName}
                        </p>
                        <p className="text-[12.5px] sm:text-[13px] font-medium text-[#141414]/75 mt-0.5">
                          {item.authorRole}
                        </p>
                      </div>
                    </div>

                    {item.conceptContext && (
                      <div>
                        <span className="inline-flex items-center rounded-full bg-white/75 border border-[#141414]/10 px-3 py-1 text-[11.5px] font-semibold text-[#141414]">
                          {item.conceptContext}
                        </span>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Interactive Dot Pills */}
        {total > 1 && (
          <div
            role="tablist"
            aria-label="Select sample testimonial layout card"
            className="mt-7 flex items-center justify-center gap-2"
          >
            {visibleTestimonials.map((item, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={`dot-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Focus sample quote ${idx + 1}: ${item.authorName}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    active
                      ? "w-9 bg-[#141414]"
                      : "w-2.5 bg-[#141414]/25 hover:bg-[#141414]/50"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default TestimonialsCarouselSection;
