import React from "react";
import Link from "next/link";

export interface RollingPillButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "dark" | "accent" | "white" | "outline";
  className?: string;
  showTail?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}

const VARIANT_STYLES: Record<
  NonNullable<RollingPillButtonProps["variant"]>,
  {
    button: string;
    tailFill: string;
    tailStroke: string;
    arrowWrap: string;
  }
> = {
  dark: {
    button:
      "bg-[#141414] hover:bg-[#222222] text-white border border-[#141414] shadow-[0_14px_28px_-14px_rgba(20,20,20,0.5)] hover:-translate-y-0.5 active:translate-y-0",
    tailFill: "#222222",
    tailStroke: "rgba(20, 20, 20, 0.9)",
    arrowWrap: "bg-white/[0.12] text-white group-hover:bg-[var(--brand-accent,#FF5A36)]",
  },
  accent: {
    button:
      "bg-[var(--brand-accent,#FF5A36)] hover:bg-[var(--brand-accent-strong,#FF4D1A)] text-white border border-transparent shadow-[0_16px_30px_-14px_rgba(255,77,26,0.55)] hover:-translate-y-0.5 active:translate-y-0",
    tailFill: "var(--brand-accent-strong, #FF4D1A)",
    tailStroke: "transparent",
    arrowWrap: "bg-[#141414]/15 text-white group-hover:bg-[#141414]/25",
  },
  white: {
    button:
      "bg-white hover:bg-[#FFFCF3] text-[#141414] border border-[#141414]/[0.12] shadow-badge hover:-translate-y-0.5 active:translate-y-0",
    tailFill: "#FFFCF3",
    tailStroke: "rgba(20, 20, 20, 0.12)",
    arrowWrap:
      "bg-[#141414]/[0.07] text-[#141414] group-hover:bg-[var(--brand-accent,#FF5A36)] group-hover:text-white",
  },
  outline: {
    button:
      "bg-transparent hover:bg-[#141414]/[0.06] text-[#141414] border border-[#141414]/20 hover:border-[#141414]/35 hover:-translate-y-0.5 active:translate-y-0",
    tailFill: "#141414",
    tailStroke: "rgba(20, 20, 20, 0.2)",
    arrowWrap: "bg-[#141414]/[0.07] text-[#141414] group-hover:bg-[#141414] group-hover:text-white",
  },
};

/**
 * Buzzy-inspired rolling-text speech-tail pill button.
 * Uses `.rolling-pill`, `.rolling-pill-track`, `.rolling-pill-inner`, and `.rolling-pill-tail`
 * from globals.css (which also enforces prefers-reduced-motion).
 */
export function RollingPillButton({
  label,
  href,
  onClick,
  type = "button",
  variant = "dark",
  className = "",
  showTail = true,
  disabled = false,
  ariaLabel,
}: RollingPillButtonProps) {
  const styles = VARIANT_STYLES[variant];
  const sharedClassName = `rolling-pill group px-5 py-3 text-[14.5px] font-semibold tracking-[-0.01em] select-none ${
    styles.button
  } ${
    disabled ? "opacity-55 pointer-events-none cursor-not-allowed" : "cursor-pointer"
  } ${className}`.trim();

  const innerContent = (
    <>
      <span className="rolling-pill-track">
        <span className="rolling-pill-inner">
          <span className="block h-[1.25em] leading-[1.25em] whitespace-nowrap">
            {label}
          </span>
          <span
            className="block h-[1.25em] leading-[1.25em] whitespace-nowrap"
            aria-hidden="true"
          >
            {label}
          </span>
        </span>
      </span>

      <span
        className={`inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${styles.arrowWrap}`}
        aria-hidden="true"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] motion-reduce:transition-none motion-reduce:group-hover:transform-none"
        >
          <path
            d="M2.75 9.25L9.25 2.75M9.25 2.75H4.25M9.25 2.75V7.75"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {showTail && (
        <svg
          width="14"
          height="10"
          viewBox="0 0 14 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="rolling-pill-tail"
        >
          <path
            d="M1.2 0L12.8 0C10.85 3.85 7.45 7.35 2.45 9.15C1.72 9.42 1.12 8.78 1.38 8.06C2.14 5.92 2.18 3.15 1.2 0Z"
            fill={styles.tailFill}
          />
          {styles.tailStroke !== "transparent" && (
            <path
              d="M1.2 0.35C2.18 3.22 2.14 5.95 1.38 8.06C1.12 8.78 1.72 9.42 2.45 9.15C7.42 7.36 10.82 3.9 12.8 0.35"
              stroke={styles.tailStroke}
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={disabled ? (e) => e.preventDefault() : onClick}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        className={sharedClassName}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={sharedClassName}
    >
      {innerContent}
    </button>
  );
}

export default RollingPillButton;
