"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import type {
  BrandSettings,
  PageContent,
  PastelSurface,
  PortfolioItem,
} from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface KringleRibbonHeroProps {
  brand: BrandSettings;
  pages: PageContent;
  portfolio: PortfolioItem[];
}

interface RibbonCardItem {
  id: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  pastelBg: PastelSurface;
  demoBadge: string;
  imageUrl: string;
  metricChip: string;
  motifIndex: number;
}

interface OrbitDimensions {
  rx: number;
  ry: number;
  pitchY: number;
}

interface CardPose {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  opacity: number;
  zOrder: number;
}

const TOTAL_RIBBON_CARDS = 6;
// Chosen so 3 cards start cleanly in FRONT (z > 0) and 3 in BACK (z < 0), well away from z = 0
const INITIAL_PHASE = 0.42;
const BASE_AUTO_OMEGA = 0.0042;

const DEFAULT_SSR_DIMS: OrbitDimensions = {
  rx: 380,
  ry: 92,
  pitchY: 40,
};

const FALLBACK_CONCEPTS: Omit<RibbonCardItem, "motifIndex">[] = [
  {
    id: "fallback-cms-engine",
    shortTitle: "Owner CMS",
    subtitle: "Live SSR Metadata & Content Control",
    category: "Editable System",
    pastelBg: "#FFE27A",
    demoBadge: "Demo Concept — Not a Client Project",
    imageUrl: "/images/services/business-websites.webp",
    metricChip: "SSR + RLS",
  },
  {
    id: "fallback-pulse-launch",
    shortTitle: "PulseLaunch",
    subtitle: "Conversion Funnel & Lead Flow Kit",
    category: "Landing System",
    pastelBg: "#CFE3FF",
    demoBadge: "Demo Concept — Not a Client Project",
    imageUrl: "/images/services/landing-funnels.webp",
    metricChip: "Mobile-First",
  },
  {
    id: "fallback-atelier-shop",
    shortTitle: "AtelierGrid",
    subtitle: "Editorial Catalog & Checkout Prep",
    category: "E-Commerce Concept",
    pastelBg: "#FFD0E4",
    demoBadge: "Demo Concept — Not a Client Project",
    imageUrl: "/images/services/ecommerce-storefront.webp",
    metricChip: "Storefront UX",
  },
  {
    id: "fallback-verve-audit",
    shortTitle: "VerveAudit",
    subtitle: "Semantic H1–H3 & Speed Refactor",
    category: "Redesign & UX",
    pastelBg: "#CDEFD9",
    demoBadge: "Demo Concept — Not a Client Project",
    imageUrl: "/images/services/redesign-seo.webp",
    metricChip: "Core Vitals",
  },
  {
    id: "fallback-aura-booking",
    shortTitle: "AuraClinic",
    subtitle: "Outpatient Care & Intake Concept",
    category: "Business Website",
    pastelBg: "#CFE3FF",
    demoBadge: "Demo Concept — Not a Client Project",
    imageUrl: "/images/portfolio/auraclinic.webp",
    metricChip: "Intake UI",
  },
  {
    id: "fallback-metric-b2b",
    shortTitle: "MetricFlow",
    subtitle: "B2B Scope Qualification Concept",
    category: "Landing Page & Funnel",
    pastelBg: "#FFE27A",
    demoBadge: "Demo Concept — Not a Client Project",
    imageUrl: "/images/portfolio/metricflow.webp",
    metricChip: "4-Stage Flow",
  },
];

const PASTEL_PALETTE: PastelSurface[] = [
  "#FFE27A",
  "#CFE3FF",
  "#FFD0E4",
  "#CDEFD9",
];

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function splitConceptTitle(rawTitle: string, fallbackSummary: string): {
  shortTitle: string;
  subtitle: string;
} {
  const separators = [" — ", " – ", " - ", ": "];
  for (const sep of separators) {
    if (rawTitle.includes(sep)) {
      const [head, ...rest] = rawTitle.split(sep);
      return {
        shortTitle: head.trim(),
        subtitle: rest.join(sep).trim() || fallbackSummary,
      };
    }
  }
  return {
    shortTitle: rawTitle.trim(),
    subtitle: fallbackSummary,
  };
}

function computeCardPose(
  index: number,
  phase: number,
  tiltX: number,
  tiltY: number,
  dims: OrbitDimensions
): CardPose {
  const t = phase + (index * Math.PI * 2) / TOTAL_RIBBON_CARDS;
  const cosT = Math.cos(t);
  const sinT = Math.sin(t);
  const sin2T = Math.sin(2 * t);
  const cos2T = Math.cos(2 * t);

  // 3D tilted elliptical / figure-8 Möbius ribbon orbit:
  // x = cos(t) * rx, y = sin(2*t) * ry + tilt, z = sin(t)
  const tilt = sinT * (dims.pitchY + tiltY * 44) + cosT * (tiltX * 24);
  const x = cosT * dims.rx;
  const y = sin2T * dims.ry + tilt;
  const z = sinT;

  // Natural cylindrical wrap + twisted figure-8 banking
  const rotY = -cosT * 26;
  const rotX = sin2T * 9 - tiltY * 14;
  const rotZ = cos2T * 12.5 + sinT * 4.5 + tiltX * 7;

  const depth01 = (z + 1) * 0.5; // 0 (deepest back) -> 1 (closest front)
  const scale = 0.78 + depth01 * 0.27;
  const opacity = z < 0 ? 0.75 + (z + 1) * 0.21 : 1;
  const zOrder = Math.round(depth01 * 100);

  return { x, y, z, rotX, rotY, rotZ, scale, opacity, zOrder };
}

function computeFrontBitmask(phase: number): number {
  let mask = 0;
  for (let i = 0; i < TOTAL_RIBBON_CARDS; i += 1) {
    const t = phase + (i * Math.PI * 2) / TOTAL_RIBBON_CARDS;
    if (Math.sin(t) >= 0) {
      mask |= 1 << i;
    }
  }
  return mask;
}

function formatPoseTransform(pose: CardPose): string {
  return `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(
    2
  )}px, 0px) perspective(920px) rotateY(${pose.rotY.toFixed(
    2
  )}deg) rotateX(${pose.rotX.toFixed(2)}deg) rotateZ(${pose.rotZ.toFixed(
    2
  )}deg) scale(${pose.scale.toFixed(3)})`;
}

function MiniConceptWireframe({ motifIndex }: { motifIndex: number }) {
  const variant = motifIndex % 4;
  if (variant === 0) {
    return (
      <div className="grid grid-cols-3 gap-1 pt-0.5" aria-hidden="true">
        <div className="col-span-2 h-6 sm:h-7 rounded-md bg-white/75 border border-[#141414]/10 p-1 flex flex-col justify-between">
          <span className="h-1 w-8 rounded-full bg-[#141414]/70" />
          <span className="h-1 w-11 rounded-full bg-[#141414]/25" />
        </div>
        <div className="h-6 sm:h-7 rounded-md bg-[#141414]/90 p-1 flex items-end justify-end">
          <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
        </div>
      </div>
    );
  }
  if (variant === 1) {
    return (
      <div
        className="h-6 sm:h-7 rounded-md bg-white/75 border border-[#141414]/10 px-1.5 py-1 flex items-end gap-1"
        aria-hidden="true"
      >
        <span className="h-2.5 flex-1 rounded-[3px] bg-[#141414]/20" />
        <span className="h-3.5 flex-1 rounded-[3px] bg-[#141414]/40" />
        <span className="h-[18px] flex-1 rounded-[3px] bg-[#FF5A36]/85" />
        <span className="h-3 flex-1 rounded-[3px] bg-[#141414]/65" />
      </div>
    );
  }
  if (variant === 2) {
    return (
      <div className="flex items-center gap-1 pt-0.5" aria-hidden="true">
        <div className="h-6 sm:h-7 flex-1 rounded-md bg-white/80 border border-[#141414]/10 p-1 flex items-center gap-1">
          <span className="h-3.5 w-3.5 rounded-full bg-[#141414]/85 shrink-0" />
          <div className="flex flex-col gap-0.5 min-w-0 flex-1">
            <span className="h-1 w-full rounded-full bg-[#141414]/60" />
            <span className="h-1 w-2/3 rounded-full bg-[#141414]/25" />
          </div>
        </div>
        <div className="h-6 sm:h-7 w-7 rounded-md bg-white/55 border border-[#141414]/10 flex items-center justify-center text-[9px] font-bold text-[#141414]">
          ↗
        </div>
      </div>
    );
  }
  return (
    <div
      className="h-6 sm:h-7 rounded-md bg-white/75 border border-[#141414]/10 px-1.5 py-1 flex items-center justify-between gap-1"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-0.5">
        <span className="h-1 w-10 rounded-full bg-[#141414]/70" />
        <span className="h-1 w-6 rounded-full bg-[#141414]/30" />
      </div>
      <span className="rounded-full bg-[#141414] px-1.5 py-0.5 text-[7.5px] font-bold text-white">
        CMS
      </span>
    </div>
  );
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function KringleRibbonHero({
  brand,
  pages,
  portfolio,
}: KringleRibbonHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const officialName = brand.officialName || "Webnova Aura Enterprises";
  const heroWordmark = brand.heroWordmark || "webnova";

  // Build deterministic 6-card concept deck from visible portfolio items + studio system cards
  const ribbonCards = useMemo<RibbonCardItem[]>(() => {
    const visiblePortfolio = (portfolio || [])
      .filter((item) => item.isVisible !== false)
      .sort((a, b) => a.orderIndex - b.orderIndex);

    const mappedFromPortfolio: RibbonCardItem[] = visiblePortfolio
      .slice(0, TOTAL_RIBBON_CARDS)
      .map((item, idx) => {
        const { shortTitle, subtitle } = splitConceptTitle(
          item.title,
          item.summary
        );
        const pastel =
          PASTEL_PALETTE.includes(item.pastelBg)
            ? item.pastelBg
            : PASTEL_PALETTE[idx % PASTEL_PALETTE.length];
        return {
          id: item.id || `portfolio-ribbon-${idx}`,
          shortTitle,
          subtitle,
          category: item.category,
          pastelBg: pastel,
          demoBadge: item.demoBadge || "Demo Concept — Not a Client Project",
          imageUrl: item.imageUrl || "",
          metricChip: item.deliverables?.[0] || item.category,
          motifIndex: idx,
        };
      });

    const combined = [...mappedFromPortfolio];
    let fallbackIdx = 0;
    while (combined.length < TOTAL_RIBBON_CARDS) {
      const fb = FALLBACK_CONCEPTS[fallbackIdx % FALLBACK_CONCEPTS.length];
      combined.push({
        ...fb,
        id: `${fb.id}-${combined.length}`,
        pastelBg: PASTEL_PALETTE[combined.length % PASTEL_PALETTE.length],
        motifIndex: combined.length,
      });
      fallbackIdx += 1;
    }

    return combined.slice(0, TOTAL_RIBBON_CARDS);
  }, [portfolio]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardElsRef = useRef<(HTMLDivElement | null)[]>(
    Array(TOTAL_RIBBON_CARDS).fill(null)
  );
  const dimsRef = useRef<OrbitDimensions>(DEFAULT_SSR_DIMS);

  const physicsRef = useRef({
    phase: INITIAL_PHASE,
    omega: BASE_AUTO_OMEGA,
    spinDir: 1,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    isDragging: false,
    pointerId: -1,
    lastX: 0,
    lastY: 0,
    lastMoveTs: 0,
  });

  const [frontMask, setFrontMask] = useState<number>(() =>
    computeFrontBitmask(INITIAL_PHASE)
  );
  const frontMaskRef = useRef<number>(frontMask);

  // Imperatively sync all 6 card DOM nodes at 60fps without triggering React renders
  const syncCardDomNodes = useCallback(() => {
    const { phase, tiltX, tiltY } = physicsRef.current;
    const dims = dimsRef.current;
    let nextMask = 0;

    for (let i = 0; i < TOTAL_RIBBON_CARDS; i += 1) {
      const pose = computeCardPose(i, phase, tiltX, tiltY, dims);
      if (pose.z >= 0) {
        nextMask |= 1 << i;
      }

      const el = cardElsRef.current[i];
      if (el) {
        el.style.transform = formatPoseTransform(pose);
        el.style.opacity = pose.opacity.toFixed(3);
        el.style.zIndex = String(pose.zOrder);
      }
    }

    if (nextMask !== frontMaskRef.current) {
      frontMaskRef.current = nextMask;
      setFrontMask(nextMask);
    }
  }, []);

  // Ensure zero single-frame jump whenever a card crosses z = 0 between back (z-10) and front (z-30)
  useIsomorphicLayoutEffect(() => {
    syncCardDomNodes();
  }, [frontMask, syncCardDomNodes]);

  // Responsive orbit sizing via ResizeObserver
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const updateDimensions = () => {
      const rect = stageEl.getBoundingClientRect();
      const w = rect.width || window.innerWidth;
      const h = rect.height || 420;

      if (w < 640) {
        dimsRef.current = {
          rx: clamp(w * 0.34, 108, 165),
          ry: clamp(h * 0.17, 46, 68),
          pitchY: 28,
        };
      } else if (w < 1024) {
        dimsRef.current = {
          rx: clamp(w * 0.36, 220, 315),
          ry: clamp(h * 0.19, 68, 88),
          pitchY: 36,
        };
      } else {
        dimsRef.current = {
          rx: clamp(w * 0.35, 340, 470),
          ry: clamp(h * 0.21, 86, 114),
          pitchY: 44,
        };
      }
      syncCardDomNodes();
    };

    updateDimensions();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateDimensions);
      observer.observe(stageEl);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [syncCardDomNodes]);

  // 60fps requestAnimationFrame physics loop (paused automatically when prefers-reduced-motion is true)
  useEffect(() => {
    if (prefersReducedMotion) {
      physicsRef.current.omega = 0;
      physicsRef.current.tiltX = 0;
      physicsRef.current.tiltY = 0;
      physicsRef.current.targetTiltX = 0;
      physicsRef.current.targetTiltY = 0;
      syncCardDomNodes();
      return;
    }

    let rafId = 0;
    let prevTs = performance.now();

    const step = (now: number) => {
      const dtMs = Math.min(now - prevTs, 48);
      prevTs = now;
      const dtFrames = dtMs / 16.6667;

      const state = physicsRef.current;

      if (!state.isDragging) {
        const targetAutoOmega = BASE_AUTO_OMEGA * state.spinDir;
        state.omega +=
          (targetAutoOmega - state.omega) * Math.min(1, 0.042 * dtFrames);
        state.phase += state.omega * dtFrames;

        state.targetTiltX *= Math.pow(0.91, dtFrames);
        state.targetTiltY *= Math.pow(0.92, dtFrames);
      }

      state.tiltX +=
        (state.targetTiltX - state.tiltX) * Math.min(1, 0.16 * dtFrames);
      state.tiltY +=
        (state.targetTiltY - state.tiltY) * Math.min(1, 0.16 * dtFrames);

      // Keep phase bounded cleanly inside [0, 2π * 64]
      if (state.phase > Math.PI * 128 || state.phase < -Math.PI * 128) {
        state.phase %= Math.PI * 2;
      }

      syncCardDomNodes();
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, syncCardDomNodes]);

  // Pointer drag-to-pull physics handlers
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    const state = physicsRef.current;
    state.isDragging = true;
    state.pointerId = event.pointerId;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.lastMoveTs = performance.now();

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = physicsRef.current;
    if (!state.isDragging || state.pointerId !== event.pointerId) return;

    const now = performance.now();
    const dtFrames = Math.max((now - state.lastMoveTs) / 16.6667, 0.4);
    const dx = event.clientX - state.lastX;
    const dy = event.clientY - state.lastY;

    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.lastMoveTs = now;

    // Front cards sit near t = π/2 where dx/dt = -sin(t)*rx < 0,
    // so dragging right (dx > 0) decreases phase to pull front cards right with the cursor.
    const radiusScale = Math.max(dimsRef.current.rx, 150);
    const deltaPhase = -(dx / radiusScale) * 1.25;

    state.phase += deltaPhase;
    if (Math.abs(deltaPhase) > 0.0004) {
      state.spinDir = deltaPhase >= 0 ? 1 : -1;
    }

    const instantOmega = clamp(deltaPhase / dtFrames, -0.14, 0.14);
    state.omega = state.omega * 0.5 + instantOmega * 0.5;

    state.targetTiltX = clamp(state.targetTiltX + dx * 0.006, -0.75, 0.75);
    state.targetTiltY = clamp(state.targetTiltY + dy * 0.005, -0.85, 0.85);

    if (prefersReducedMotion) {
      state.tiltX = state.targetTiltX * 0.5;
      state.tiltY = state.targetTiltY * 0.5;
    }

    syncCardDomNodes();
  };

  const endPointerDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = physicsRef.current;
    if (!state.isDragging || state.pointerId !== event.pointerId) return;
    state.isDragging = false;
    state.pointerId = -1;

    if (prefersReducedMotion) {
      state.omega = 0;
      state.targetTiltX = 0;
      state.targetTiltY = 0;
      state.tiltX = 0;
      state.tiltY = 0;
      syncCardDomNodes();
    }

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }
  };

  // Keyboard accessible ribbon rotation (Left/Right/Up/Down arrows on focused stage)
  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const state = physicsRef.current;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      state.spinDir = -1;
      if (prefersReducedMotion) {
        state.phase -= Math.PI / 6;
        syncCardDomNodes();
      } else {
        state.omega = clamp(state.omega - 0.036, -0.12, 0.12);
      }
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      state.spinDir = 1;
      if (prefersReducedMotion) {
        state.phase += Math.PI / 6;
        syncCardDomNodes();
      } else {
        state.omega = clamp(state.omega + 0.036, -0.12, 0.12);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      state.targetTiltY = clamp(state.targetTiltY - 0.25, -0.85, 0.85);
      if (prefersReducedMotion) {
        state.tiltY = state.targetTiltY;
        syncCardDomNodes();
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      state.targetTiltY = clamp(state.targetTiltY + 0.25, -0.85, 0.85);
      if (prefersReducedMotion) {
        state.tiltY = state.targetTiltY;
        syncCardDomNodes();
      }
    }
  };

  const triggerGentleRibbonNudge = () => {
    const state = physicsRef.current;
    if (prefersReducedMotion) {
      state.phase -= Math.PI / 3;
      syncCardDomNodes();
    } else {
      state.omega = state.spinDir * 0.065;
    }
  };

  const renderRibbonCard = (card: RibbonCardItem, index: number, isFront: boolean) => {
    const initialPose = computeCardPose(
      index,
      physicsRef.current.phase,
      physicsRef.current.tiltX,
      physicsRef.current.tiltY,
      dimsRef.current
    );

    return (
      <div
        key={card.id}
        ref={(el) => {
          cardElsRef.current[index] = el;
        }}
        data-ribbon-card-index={index}
        style={{
          transform: formatPoseTransform(initialPose),
          opacity: Number(initialPose.opacity.toFixed(3)),
          zIndex: initialPose.zOrder,
          willChange: prefersReducedMotion ? "auto" : "transform, opacity",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -ml-[72px] -mt-[52px] w-[144px] sm:-ml-[88px] sm:-mt-[62px] sm:w-[176px] lg:-ml-[98px] lg:-mt-[68px] lg:w-[196px]"
      >
        <div
          style={{ backgroundColor: card.pastelBg }}
          className={`rounded-[20px] sm:rounded-[22px] border border-[#141414]/15 p-2.5 sm:p-3 transition-shadow duration-300 ${
            isFront
              ? "shadow-[0_22px_44px_-20px_rgba(20,20,20,0.34),inset_0_1px_0_rgba(255,255,255,0.65)]"
              : "shadow-[0_12px_26px_-18px_rgba(20,20,20,0.22),inset_0_1px_0_rgba(255,255,255,0.45)]"
          }`}
        >
          {/* Card Header: Mandatory Mini DEMO CONCEPT Chip + Metric Tag */}
          <div className="flex items-center justify-between gap-1.5 mb-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#141414] text-white px-2 py-0.5 text-[8px] sm:text-[8.5px] font-bold uppercase tracking-[0.07em] leading-none">
              <span className="h-1 w-1 rounded-full bg-[#FF5A36]" />
              <span>DEMO CONCEPT</span>
            </span>
            <span className="hidden sm:inline-block truncate max-w-[66px] rounded-full bg-white/65 border border-[#141414]/10 px-1.5 py-0.5 text-[8px] font-semibold text-[#141414]/80 leading-none">
              {card.metricChip}
            </span>
          </div>

          {/* Card Visual Preview Miniature Photography Strip */}
          {card.imageUrl?.trim() ? (
            <div className="relative h-10 sm:h-12 lg:h-[52px] w-full rounded-[11px] overflow-hidden bg-white/85 border border-[#141414]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] mb-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.imageUrl}
                alt={`${card.shortTitle} — ${card.demoBadge}`}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-cover select-none"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#141414]/[0.08] rounded-[11px]" />
            </div>
          ) : (
            <div className="mb-2">
              <MiniConceptWireframe motifIndex={card.motifIndex} />
            </div>
          )}

          {/* Card Concept Title & Category */}
          <div className="min-w-0">
            <p className="font-display text-[12.5px] sm:text-[14px] font-bold leading-tight tracking-[-0.02em] text-[#141414] truncate">
              {card.shortTitle}
            </p>
            <p className="text-[10px] sm:text-[11px] font-medium leading-snug text-[#141414]/75 truncate mt-0.5">
              {card.category}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      aria-label={`${officialName} Hero`}
      className="min-h-[100svh] bg-[#efede8] relative overflow-hidden flex flex-col justify-between pt-28 pb-7 px-4 sm:px-8"
    >
      {/* Subtle Architectural Studio Backdrop Glow & Orbital Elliptical Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <div className="absolute -top-20 -left-16 h-[340px] w-[420px] rounded-full bg-[#FFE27A]/30 blur-3xl" />
        <div className="absolute top-1/4 -right-20 h-[320px] w-[380px] rounded-full bg-[#FF5A36]/15 blur-3xl" />
        <div className="absolute -bottom-20 left-1/4 h-[300px] w-[420px] rounded-full bg-[#CFE3FF]/30 blur-3xl" />
        <div className="h-[440px] w-[760px] rounded-full bg-gradient-to-tr from-[#FFFCF3]/85 via-white/50 to-[#CDEFD9]/30 blur-3xl" />
        <svg
          viewBox="0 0 1000 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute w-[92%] max-w-[980px] opacity-35"
        >
          <ellipse
            cx="500"
            cy="210"
            rx="440"
            ry="135"
            stroke="#111111"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="5 7"
            transform="rotate(-7 500 210)"
          />
          <ellipse
            cx="500"
            cy="210"
            rx="420"
            ry="118"
            stroke="#111111"
            strokeOpacity="0.09"
            strokeWidth="1"
            transform="rotate(6 500 210)"
          />
        </svg>
      </div>

      {/* Top Centered Eyebrow Speech Badge */}
      <div className="max-w-[1360px] mx-auto w-full flex justify-center relative z-40 pt-1">
        <SpeechBadge
          label={
            pages.heroEyebrow ||
            `${officialName} · Demonstration Agency Platform`
          }
          bg="#FFFCF3"
        />
      </div>

      {/* Centerpiece Interactive 3D Ribbon Stage + Single Semantic H1 */}
      <div
        ref={stageRef}
        role="region"
        tabIndex={0}
        aria-label={`Interactive 3D concept showcase around ${officialName}. Drag in any direction or press arrow keys to orbit concept cards.`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPointerDrag}
        onPointerCancel={endPointerDrag}
        onKeyDown={handleStageKeyDown}
        className="relative flex-1 w-full max-w-[1360px] mx-auto flex items-center justify-center my-2 sm:my-4 min-h-[320px] sm:min-h-[410px] lg:min-h-[470px] cursor-grab active:cursor-grabbing select-none touch-pan-y rounded-[28px]"
      >
        {/* BACK Layer (z-10): Cards with z < 0 pass BEHIND the giant webnova wordmark (z-20) */}
        <div
          data-ribbon-layer="back"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          {ribbonCards.map((card, idx) =>
            (frontMask & (1 << idx)) === 0
              ? renderRibbonCard(card, idx, false)
              : null
          )}
        </div>

        {/* CENTERPIECE Layer (z-20): Accessible Single H1 with Giant Wordmark + Official Name */}
        <h1 className="relative z-20 flex flex-col items-center justify-center text-center pointer-events-none select-none px-2">
          <span className="font-display font-bold text-[56px] sm:text-[92px] lg:text-[132px] xl:text-[152px] leading-[0.9] tracking-[-0.05em] text-[#111111]">
            {heroWordmark}
          </span>
          <span className="mt-3 sm:mt-4 inline-flex items-center gap-2 rounded-full bg-[#efede8]/[0.88] backdrop-blur-md border border-[#111111]/[0.12] px-3.5 py-1.5 text-[12px] sm:text-[13.5px] font-semibold tracking-[-0.01em] text-[#3a3631] shadow-sm">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent-strong,#ff4d1a)]"
              aria-hidden="true"
            />
            <span>{officialName}</span>
          </span>
        </h1>

        {/* FRONT Layer (z-30): Cards with z >= 0 weave IN FRONT OF the giant webnova wordmark (z-20) */}
        <div
          data-ribbon-layer="front"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
        >
          {ribbonCards.map((card, idx) =>
            (frontMask & (1 << idx)) !== 0
              ? renderRibbonCard(card, idx, true)
              : null
          )}
        </div>

        {/* Screen-Reader Accessible Summary of the 6 Orbiting Demo Concepts */}
        <ul className="sr-only">
          {ribbonCards.map((card) => (
            <li key={`sr-${card.id}`}>
              {card.shortTitle} ({card.category}) — {card.demoBadge}
            </li>
          ))}
        </ul>
      </div>

      {/* Exact Kringle 3-Part Bottom Hero Footer Row */}
      <div className="max-w-[1360px] mx-auto w-full grid grid-cols-1 md:grid-cols-3 items-end gap-6 z-40 pt-6 relative">
        {/* Left: Intro Paragraph + Primary & Secondary CTAs */}
        <div className="flex flex-col items-start">
          <p className="text-[17px] sm:text-[19px] leading-[1.45] tracking-[-0.01em] text-[#111111] max-w-[380px]">
            {pages.heroIntro}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <RollingPillButton
              label={pages.heroPrimaryCtaLabel || "Explore Services"}
              href="/services"
              variant="dark"
            />
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1.5 py-2 text-[14px] font-semibold text-[#111111] hover:text-[var(--brand-accent-strong,#ff4d1a)] transition-colors"
            >
              <span className="underline decoration-[#111111]/25 underline-offset-4 group-hover:decoration-[var(--brand-accent-strong,#ff4d1a)]">
                {pages.heroSecondaryCtaLabel || "View Demo Concepts"}
              </span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                <path
                  d="M2.75 9.25L9.25 2.75M9.25 2.75H4.25M9.25 2.75V7.75"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* Center: Frosted Interactive Drag Hint Pill */}
        <div className="flex justify-start md:justify-center">
          <button
            type="button"
            onClick={triggerGentleRibbonNudge}
            className="inline-flex items-center gap-2.5 rounded-full bg-white/65 hover:bg-white/85 backdrop-blur-md border border-[#111111]/10 px-4 py-2.5 text-[13.5px] font-medium text-[#111111] md:mx-auto shadow-sm transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="text-[var(--brand-accent-strong,#ff4d1a)] shrink-0"
            >
              <path
                d="M18 11V7.5C18 6.67157 17.3284 6 16.5 6C15.6716 6 15 6.67157 15 7.5V10M15 10V5.5C15 4.67157 14.3284 4 13.5 4C12.6716 4 12 4.67157 12 5.5V10M12 10V6.5C12 5.67157 11.3284 5 10.5 5C9.67157 5 9 5.67157 9 6.5V13.5L7.12132 11.6213C6.34027 10.8403 5.07394 10.8403 4.29289 11.6213L4.12132 11.7929C3.42893 12.4853 3.35652 13.5844 3.95118 14.3612L7.39919 18.8657C8.40778 20.1833 9.97353 20.9556 11.6331 20.9556H13.5C16.5376 20.9556 19 18.4932 19 15.4556V11.5C19 10.6716 18.5523 10 18 10"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>
              {pages.heroDragHint || "Drag to pull the concept ribbon"}
            </span>
          </button>
        </div>

        {/* Right: Scroll Label + 36x36 Circular Border Ring with Bouncing 16px Down-Arrow */}
        <div className="flex items-center md:justify-end">
          <a
            href="#services"
            className="group inline-flex items-center gap-3 text-[14px] font-medium text-[#6e6a63] hover:text-[#111111] transition-colors"
          >
            <span>{pages.heroScrollLabel || "Scroll to explore"}</span>
            <span className="h-9 w-9 border border-[#111111]/20 group-hover:border-[#111111]/45 group-hover:bg-white/55 rounded-full flex items-center justify-center transition-colors shrink-0">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="animate-scroll-bounce text-[#111111]"
              >
                <path
                  d="M8 3.25V12.75M8 12.75L12.25 8.5M8 12.75L3.75 8.5"
                  stroke="currentColor"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default KringleRibbonHero;
