import React from "react";

export interface SpeechBadgeProps {
  label: string;
  bg?: string;
  dotColor?: string;
  className?: string;
}

/**
 * Buzzy-inspired speech-bubble eyebrow badge with 7x7px accent dot
 * and crisp bottom-left 14x10px SVG speech tail matching `bg`.
 */
export function SpeechBadge({
  label,
  bg = "#FFFFFF",
  dotColor = "var(--brand-accent, #FF5A36)",
  className = "",
}: SpeechBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-[14px] px-3.5 py-2 text-[13.5px] font-semibold leading-tight text-[#141414] shadow-badge border border-[#141414]/10 relative select-none ${className}`.trim()}
      style={{ backgroundColor: bg }}
    >
      <span
        className="h-[7px] w-[7px] shrink-0 rounded-full"
        style={{ backgroundColor: dotColor }}
        aria-hidden="true"
      />
      <span>{label}</span>

      {/* Crisp bottom-left 14x10px SVG speech-bubble tail seamlessly fused with badge bg & hairline border */}
      <svg
        width="14"
        height="10"
        viewBox="0 0 14 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[8.5px] left-[16px] block overflow-visible"
      >
        {/* Neck mask overlapping 1.5px into bottom border for a seamless fill join */}
        <rect x="1.35" y="-1" width="11.3" height="2.2" fill={bg} />
        <path
          d="M1.2 0.2L12.8 0.2C10.85 3.85 7.45 7.35 2.45 9.15C1.72 9.42 1.12 8.78 1.38 8.06C2.14 5.92 2.18 3.15 1.2 0.2Z"
          fill={bg}
        />
        <path
          d="M1.2 0.35C2.18 3.22 2.14 5.95 1.38 8.06C1.12 8.78 1.72 9.42 2.45 9.15C7.42 7.36 10.82 3.9 12.8 0.35"
          stroke="rgba(20, 20, 20, 0.1)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default SpeechBadge;
