"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { BrandSettings } from "@/types/cms";

export interface KringleNavbarProps {
  brand: BrandSettings;
  currentPath?: string;
}

interface NavLinkItem {
  label: string;
  href: string;
  indexLabel: string;
}

const PRIMARY_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/", indexLabel: "01" },
  { label: "About", href: "/about", indexLabel: "02" },
  { label: "Services", href: "/services", indexLabel: "03" },
  { label: "Portfolio", href: "/portfolio", indexLabel: "04" },
  { label: "Insights", href: "/blog", indexLabel: "05" },
  { label: "Process", href: "/process", indexLabel: "06" },
  { label: "Contact", href: "/contact", indexLabel: "07" },
];

function isRouteActive(activePath: string, href: string): boolean {
  if (href === "/") {
    return activePath === "/";
  }
  return activePath === href || activePath.startsWith(`${href}/`);
}

export function KringleNavbar({ brand, currentPath }: KringleNavbarProps) {
  const pathname = usePathname();
  const activePath = currentPath ?? pathname ?? "/";
  const prefersReducedMotion = useReducedMotion();

  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const officialName = brand.officialName || "Webnova Aura Enterprises";
  const wordmark = brand.heroWordmark || "webnova";
  const ctaLabel = brand.navCtaLabel || "Start a Project";

  // Close drawer automatically on route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [activePath]);

  // Lock background scroll & bind Escape key while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Shift focus into drawer close button for keyboard users
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4 flex justify-center">
        <div className="w-full max-w-[1360px] rounded-full bg-[#efede8]/80 backdrop-blur-[18px] border border-[#111111]/10 pl-5 pr-2.5 py-2.5 flex items-center justify-between shadow-sm">
          {/* Left Brand Lockup */}
          <Link
            href="/"
            aria-label={officialName}
            className="group inline-flex items-center gap-2.5 shrink-0"
          >
            {brand.logoUrl?.trim() ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={brand.logoUrl}
                alt={officialName}
                className="h-8 w-auto rounded-lg object-contain"
              />
            ) : null}

            <span className="font-display text-[20px] sm:text-[22px] font-bold tracking-[-0.04em] text-[#111111] leading-none transition-opacity duration-200 group-hover:opacity-80">
              {wordmark}®
            </span>

            <span className="hidden xl:inline-flex items-center rounded-full bg-[#111111]/[0.05] border border-[#111111]/10 px-2.5 py-1 text-[11.5px] font-medium leading-none tracking-[-0.01em] text-[#4a4640] max-w-[215px] truncate">
              {officialName}
            </span>
          </Link>

          {/* Center Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-5 2xl:gap-6 text-[13.5px] xl:text-[14px] font-medium text-[#111111] whitespace-nowrap"
          >
            {PRIMARY_LINKS.map((item) => {
              const active = isRouteActive(activePath, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center gap-1.5 py-1 transition-colors duration-200 hover:text-[#6e6a63] ${
                    active ? "text-[#111111] font-semibold" : "text-[#111111]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="pointer-events-none absolute -bottom-1 left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[var(--brand-accent-strong,#ff4d1a)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}

            {/* Subtle Owner Login link */}
            <Link
              href="/admin"
              aria-current={isRouteActive(activePath, "/admin") ? "page" : undefined}
              className="relative inline-flex items-center gap-1.5 border-l border-[#111111]/15 pl-3.5 xl:pl-4 py-1 text-[13px] font-medium text-[#6e6a63] transition-colors duration-200 hover:text-[#111111] whitespace-nowrap"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="opacity-75"
              >
                <rect
                  x="3"
                  y="7"
                  width="10"
                  height="7"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M5.25 7V5.25C5.25 3.73122 6.48122 2.5 8 2.5C9.51878 2.5 10.75 3.73122 10.75 5.25V7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>Owner Login</span>
              {isRouteActive(activePath, "/admin") && (
                <span
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-full bg-[var(--brand-accent-strong,#ff4d1a)]"
                  aria-hidden="true"
                />
              )}
            </Link>
          </nav>

          {/* Right Primary CTA Pill (Desktop) */}
          <Link
            href="/contact"
            className="group hidden lg:inline-flex bg-[#111111] hover:bg-[var(--brand-accent-strong,#ff4d1a)] text-white rounded-full py-2.5 pl-5 pr-3.5 items-center gap-2.5 text-[14px] font-medium transition-colors duration-300 shrink-0"
          >
            <span>{ctaLabel}</span>
            <span
              className="h-[22px] w-[22px] rounded-full bg-[#ff4d1a] group-hover:bg-[#111111] flex items-center justify-center transition-colors duration-300 shrink-0"
              aria-hidden="true"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] motion-reduce:transition-none"
              >
                <path
                  d="M2.75 9.25L9.25 2.75M9.25 2.75H4.25M9.25 2.75V7.75"
                  stroke="#FFFFFF"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>

          {/* Mobile 46x46 Circular Coral Hamburger / Close Button */}
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="kringle-mobile-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden h-[46px] w-[46px] rounded-full bg-[#ff4d1a] hover:bg-[#e84212] text-white flex items-center justify-center shrink-0 transition-colors duration-200"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3.75 6.75H16.25M3.75 10H16.25M6.75 13.25H16.25"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Kringle Full-Bleed Rounded Mobile Coral Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="kringle-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={`${officialName} navigation menu`}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: -14 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: -10 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.12 }
                : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
            }
            className="lg:hidden rounded-[28px] fixed inset-2.5 z-50 bg-[#ff4d1a] text-white p-7 flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            {/* Drawer Header Row */}
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                aria-label={officialName}
                className="inline-flex items-center gap-2.5"
              >
                {brand.logoUrl?.trim() ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={brand.logoUrl}
                    alt={officialName}
                    className="h-8 w-auto rounded-lg bg-white/95 p-0.5 object-contain"
                  />
                ) : null}
                <span className="font-display text-[22px] font-bold tracking-[-0.04em] text-white leading-none">
                  {wordmark}®
                </span>
              </Link>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="h-[46px] w-[46px] rounded-full bg-[#111111] hover:bg-[#222222] text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M5 5L15 15M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Large Display Navigation Links */}
            <nav aria-label="Mobile navigation" className="my-5 flex flex-col gap-1.5">
              {PRIMARY_LINKS.map((item, idx) => {
                const active = isRouteActive(activePath, item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { delay: 0.04 * idx, duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                    }
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline justify-between border-b border-white/15 py-2 transition-colors hover:border-white/45"
                    >
                      <span className="inline-flex items-center gap-3">
                        <span className="tnum text-[12px] font-medium text-white/65">
                          {item.indexLabel}
                        </span>
                        <span className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-white transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:group-hover:transform-none">
                          {item.label}
                        </span>
                      </span>

                      {active ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#111111] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                          Active
                        </span>
                      ) : (
                        <span
                          className="text-white/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      )}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 px-4 py-2 text-[13.5px] font-semibold text-white transition-colors"
                >
                  <span>Owner Login (/admin)</span>
                  <span aria-hidden="true">→</span>
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#111111] hover:bg-[#222222] text-white py-2.5 pl-5 pr-3.5 text-[14px] font-semibold transition-colors"
                >
                  <span>{ctaLabel}</span>
                  <span
                    className="h-[22px] w-[22px] rounded-full bg-white text-[#111111] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.75 9.25L9.25 2.75M9.25 2.75H4.25M9.25 2.75V7.75"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </nav>

            {/* Drawer Official Studio Footer */}
            <div className="border-t border-white/20 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-[12.5px] text-white/85">
              <p className="font-semibold tracking-[-0.01em] text-white">
                {officialName}
              </p>
              <p className="text-white/75">
                Demonstration Agency Platform · Sample Content Only
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default KringleNavbar;
