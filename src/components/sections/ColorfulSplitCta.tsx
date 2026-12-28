"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { PastelSurface } from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface ColorfulSplitCtaProps {
  badge: string;
  heading: string;
  subtitle: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  imageUrl: string;
  imageAlt: string;
  pastelBg?: PastelSurface;
}

export function ColorfulSplitCta({
  badge,
  heading,
  subtitle,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  imageUrl,
  imageAlt,
  pastelBg = "#FFE27A",
}: ColorfulSplitCtaProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section aria-label={badge || heading} className="max-w-[1200px] mx-auto my-8 px-5 sm:px-10">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor: pastelBg }}
        className="rounded-[34px] border border-[#141414]/12 shadow-card p-6 sm:p-10 lg:p-12 relative overflow-hidden"
      >
        {/* Subtle Decorative Soft Glow & Dot Texture */}
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(255, 255, 255, 0.65) 0%, transparent 58%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy & RollingPillButton CTAs */}
          <div className="lg:col-span-7">
            <SpeechBadge label={badge} bg="#FFFFFF" />

            <h2 className="mt-5 font-display font-bold text-[30px] sm:text-[40px] lg:text-[44px] leading-[1.06] tracking-[-0.035em] text-[#141414]">
              {heading}
            </h2>

            <p className="mt-3.5 text-[15.5px] sm:text-[16.5px] leading-[1.64] text-[#141414]/80 max-w-[560px]">
              {subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <RollingPillButton
                label={primaryLabel}
                href={primaryHref}
                variant="dark"
                showTail
              />
              {secondaryLabel && secondaryHref && (
                <RollingPillButton
                  label={secondaryLabel}
                  href={secondaryHref}
                  variant="white"
                  showTail={false}
                />
              )}
            </div>
          </div>

          {/* Right Tilted Editorial Photography Frame */}
          <div className="lg:col-span-5">
            <div className="rounded-[26px] bg-white p-2.5 sm:p-3 border border-[#141414]/12 shadow-stage -rotate-1 hover:rotate-0 transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:rotate-0">
              <div className="relative aspect-[4/3] w-full rounded-[19px] overflow-hidden bg-[#FAF8F4] border border-[#141414]/[0.08]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt={imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#141414]/90 backdrop-blur-md text-white px-3 py-1 text-[11px] font-bold shadow-sm">
                  <Sparkles
                    className="w-3 h-3 text-[#FFE27A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Webnova Aura Studio</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default ColorfulSplitCta;
