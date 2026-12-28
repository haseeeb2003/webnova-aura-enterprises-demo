"use client";

import React, { useState } from "react";
import Link from "next/link";
import type {
  BrandSettings,
  ContactSettings,
  PageContent,
  SocialLinkItem,
} from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";

export interface BuzzyFooterProps {
  brand: BrandSettings;
  pages: PageContent;
  contact: ContactSettings;
}

const FALLBACK_SOCIALS: SocialLinkItem[] = [
  {
    id: "soc-li",
    platform: "LinkedIn",
    label: "LinkedIn — Demo Social Placeholder",
    url: "#demo-social-placeholder",
    isPlaceholder: true,
  },
  {
    id: "soc-gh",
    platform: "GitHub",
    label: "GitHub — Demo Social Placeholder",
    url: "#demo-social-placeholder",
    isPlaceholder: true,
  },
  {
    id: "soc-ig",
    platform: "Instagram",
    label: "Instagram — Demo Social Placeholder",
    url: "#demo-social-placeholder",
    isPlaceholder: true,
  },
  {
    id: "soc-x",
    platform: "X",
    label: "X / Twitter — Demo Social Placeholder",
    url: "#demo-social-placeholder",
    isPlaceholder: true,
  },
];

function SocialPlatformGlyph({ platform }: { platform: string }) {
  const norm = platform.toLowerCase();

  if (norm.includes("linkedin")) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  if (norm.includes("github")) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  if (norm.includes("insta")) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  // X / Twitter or generic fallback
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

export function BuzzyFooter({ brand, pages, contact }: BuzzyFooterProps) {
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(
    null
  );

  const socialItems =
    contact.socialLinks && contact.socialLinks.length > 0
      ? contact.socialLinks.slice(0, 4)
      : FALLBACK_SOCIALS;

  return (
    <footer className="px-4 sm:px-10 pb-14 pt-6 bg-[#FAF8F4] overflow-hidden">
      <div className="max-w-[1200px] mx-auto bg-white rounded-[40px] p-7 sm:p-14 border border-[#141414]/10 shadow-card">
        {/* Top Brand & Bio Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12">
          {/* Left: Giant Official Name + Coral Speech-Bubble Mark */}
          <div className="flex items-start sm:items-center gap-3.5 sm:gap-5 max-w-[700px] min-w-0">
            <div
              className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[var(--brand-accent,#FF5A36)] text-white inline-flex items-center justify-center shrink-0 shadow-badge mt-1 sm:mt-0"
              aria-hidden="true"
            >
              <span className="font-display font-extrabold text-[22px] sm:text-[26px] leading-none tracking-tight">
                W
              </span>
              {/* Speech-bubble pointer tail */}
              <svg
                width="12"
                height="9"
                viewBox="0 0 12 9"
                fill="none"
                className="absolute -bottom-[6px] left-3 text-[var(--brand-accent,#FF5A36)]"
              >
                <path d="M0 0H12L3.5 9L0 0Z" fill="currentColor" />
              </svg>
            </div>

            <Link
              href="/"
              className="font-display font-bold text-[38px] sm:text-[64px] tracking-[-0.04em] leading-none text-[#141414] break-words min-w-0 hover:opacity-90 transition-opacity"
            >
              {brand.officialName}
            </Link>
          </div>

          {/* Right: Tagline + 4 Animated Circular Social Discs */}
          <div className="lg:max-w-[410px] space-y-5">
            <p className="text-[15px] leading-[1.65] text-[#4A4640]">
              {pages.footerTagline}
            </p>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                {socialItems.map((social) => {
                  const isDemo =
                    social.isPlaceholder ||
                    !social.url ||
                    social.url.startsWith("#");
                  const titleLabel = isDemo
                    ? `Demo Social Placeholder (${social.platform})`
                    : social.label || social.platform;

                  if (isDemo) {
                    return (
                      <button
                        key={social.id}
                        type="button"
                        title={titleLabel}
                        aria-label={titleLabel}
                        onClick={() =>
                          setPlaceholderNotice(
                            `${social.platform} link is a Demo Social Placeholder (editable in Owner Dashboard → Contact).`
                          )
                        }
                        className="group relative w-[46px] h-[46px] rounded-full bg-[#141414] text-white inline-flex items-center justify-center overflow-hidden shrink-0"
                      >
                        <span
                          className="absolute inset-0 rounded-full bg-[var(--brand-accent,#FF5A36)] scale-0 group-hover:scale-100 group-focus-visible:scale-100 transition-transform duration-300 ease-out origin-center"
                          aria-hidden="true"
                        />
                        <span className="relative z-10">
                          <SocialPlatformGlyph platform={social.platform} />
                        </span>
                      </button>
                    );
                  }

                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={titleLabel}
                      aria-label={titleLabel}
                      className="group relative w-[46px] h-[46px] rounded-full bg-[#141414] text-white inline-flex items-center justify-center overflow-hidden shrink-0"
                    >
                      <span
                        className="absolute inset-0 rounded-full bg-[var(--brand-accent,#FF5A36)] scale-0 group-hover:scale-100 group-focus-visible:scale-100 transition-transform duration-300 ease-out origin-center"
                        aria-hidden="true"
                      />
                      <span className="relative z-10">
                        <SocialPlatformGlyph platform={social.platform} />
                      </span>
                    </a>
                  );
                })}
              </div>

              {placeholderNotice && (
                <p
                  role="status"
                  className="text-[12px] font-medium text-[#8C877E]"
                >
                  {placeholderNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 4-Column Navigation Grid with Pastel Speech-Bubble Pill Headers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-t border-[#141414]/10">
          {/* 1) Studio (#FFE27A) */}
          <div className="space-y-5">
            <SpeechBadge label="Studio" bg="#FFE27A" />
            <ul className="space-y-3 text-[15px] font-medium text-[#4A4640]">
              <li>
                <Link
                  href="/"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Concept Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Studio Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/process"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Process &amp; FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Project Enquiry
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Owner Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* 2) Capabilities (#CFE3FF) */}
          <div className="space-y-5">
            <SpeechBadge label="Capabilities" bg="#CFE3FF" />
            <ul className="space-y-3 text-[15px] font-medium text-[#4A4640]">
              <li>
                <Link
                  href="/services"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/business-websites"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Business Websites
                </Link>
              </li>
              <li>
                <Link
                  href="/services/landing-pages-and-funnels"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Landing Pages &amp; Funnels
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-setup"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  E-Commerce Setup
                </Link>
              </li>
              <li>
                <Link
                  href="/services/website-redesign-and-maintenance"
                  className="hover:text-[var(--brand-accent,#FF5A36)] transition-colors"
                >
                  Redesign, SEO &amp; Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* 3) Demo Location (#FFD0E4) */}
          <div className="space-y-5 min-w-0">
            <SpeechBadge label="Demo Location" bg="#FFD0E4" />
            <div className="space-y-3 text-[15px] leading-[1.55] text-[#4A4640]">
              <p className="font-semibold text-[#141414] break-words">
                {contact.locationText}
              </p>
              <p className="text-[14px] text-[#8C877E] break-words">
                {contact.workingHoursNote}
              </p>
            </div>
          </div>

          {/* 4) Demo Contact (#CDEFD9) */}
          <div className="space-y-5 min-w-0">
            <SpeechBadge label="Demo Contact" bg="#CDEFD9" />
            <div className="space-y-3 text-[15px] leading-[1.55] text-[#4A4640]">
              <p className="font-semibold text-[#141414] break-words">
                {contact.publicEmail} (Sample)
              </p>
              <p className="text-[14.5px] text-[#4A4640] break-words">
                {contact.publicPhone}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-[#141414]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[13.5px] text-[#8C877E]">
          <p className="text-center sm:text-left">{brand.copyrightText}</p>
          <div className="flex flex-wrap items-center justify-center gap-5 font-semibold">
            <Link
              href="/privacy"
              className="hover:text-[#141414] transition-colors"
            >
              Demo Privacy Notice
            </Link>
            <Link
              href="/admin/login"
              className="hover:text-[#141414] transition-colors"
            >
              Owner Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default BuzzyFooter;
