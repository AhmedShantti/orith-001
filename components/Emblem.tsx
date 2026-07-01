import React from "react";

/**
 * ORITH brand mark — renders the real logo art (public/logo-mark.png) as a
 * mask filled with `currentColor`, so every existing call site keeps working:
 * `size` sets the square dimension, and text color utilities
 * (e.g. text-crimson-light, text-obsidian/20) tint the mark. `animate-pulse`
 * and other opacity utilities still apply since this is a normal element.
 */
export default function Emblem({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
  /** Kept for backwards-compatibility with existing call sites; unused. */
  strokeWidth?: number;
}) {
  return (
    <span
      role="img"
      aria-label="ORITH"
      className={className}
      style={{
        display: "inline-block",
        width: size,
        height: size,
        backgroundColor: "currentColor",
        WebkitMaskImage: "url('/logo-mark.png')",
        maskImage: "url('/logo-mark.png')",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}
