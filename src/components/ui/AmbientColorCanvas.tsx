"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface AmbientColorCanvasProps {
  variant?: "fixed" | "section";
  className?: string;
}

/**
 * Lightweight decorative background aura layer rendering soft pastel radial glows
 * (#FFE27A warm gold, #FF5A36 soft coral-blush, #CFE3FF sky mist, #CDEFD9 mint)
 * paired with an ultra-subtle architectural dot-matrix grid.
 */
export function AmbientColorCanvas({
  variant = "fixed",
  className = "",
}: AmbientColorCanvasProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerPositionClass =
    variant === "fixed"
      ? "pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      : "pointer-events-none absolute inset-0 z-0 overflow-hidden select-none";

  return (
    <div
      aria-hidden="true"
      data-ambient-canvas={variant}
      className={`${containerPositionClass} ${className}`.trim()}
    >
      {/* Top-Left Warm Gold Glow (#FFE27A) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 18, 0],
                y: [0, 12, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 18,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        style={{
          background:
            "radial-gradient(circle, #FFE27A 0%, rgba(255, 226, 122, 0.45) 45%, transparent 74%)",
        }}
        className="absolute -top-28 -left-24 h-[380px] w-[420px] sm:h-[520px] sm:w-[600px] rounded-full opacity-[0.26] blur-3xl motion-reduce:transform-none"
      />

      {/* Right Soft Coral-Blush Glow (#FF5A36) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -16, 0],
                y: [0, 16, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 22,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        style={{
          background:
            "radial-gradient(circle, #FF5A36 0%, rgba(255, 208, 228, 0.52) 48%, transparent 75%)",
        }}
        className="absolute top-[14%] -right-28 h-[360px] w-[400px] sm:h-[480px] sm:w-[540px] rounded-full opacity-[0.19] blur-3xl motion-reduce:transform-none"
      />

      {/* Center-Left Sky Mist Glow (#CFE3FF) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 14, 0],
                y: [0, -14, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        style={{
          background:
            "radial-gradient(circle, #CFE3FF 0%, rgba(207, 227, 255, 0.48) 46%, transparent 74%)",
        }}
        className="absolute top-[46%] -left-20 h-[360px] w-[420px] sm:h-[500px] sm:w-[560px] rounded-full opacity-[0.25] blur-3xl motion-reduce:transform-none"
      />

      {/* Bottom-Right Fresh Mint Glow (#CDEFD9) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -14, 0],
                y: [0, -10, 0],
              }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 24,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        style={{
          background:
            "radial-gradient(circle, #CDEFD9 0%, rgba(205, 239, 217, 0.48) 48%, transparent 75%)",
        }}
        className="absolute -bottom-24 right-[4%] h-[360px] w-[440px] sm:h-[500px] sm:w-[580px] rounded-full opacity-[0.25] blur-3xl motion-reduce:transform-none"
      />

      {/* Ultra-Subtle Architectural Dot-Matrix Pattern */}
      <div
        style={{
          backgroundImage: "radial-gradient(#141414 0.6px, transparent 0.6px)",
          backgroundSize: "24px 24px",
        }}
        className="absolute inset-0 opacity-[0.035]"
      />
    </div>
  );
}

export default AmbientColorCanvas;
