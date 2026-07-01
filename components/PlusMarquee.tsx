"use client";
import React from "react";

// Tape cues are always shown in English, even when the site is in Arabic.
const CUES = ["SIGNATURE", "AURA", "ALLURE", "ÉLIXIR", "RADIANCE", "VELVET"];

export default function PlusMarquee() {
  const loop = [...CUES, ...CUES, ...CUES, ...CUES];

  return (
    <div className="bg-noir-warm border-y border-obsidian/10 py-6 plus-marquee">
      <div className="plus-marquee-track">
        {loop.map((c, i) => (
          <span key={i} className="plus-marquee-item text-obsidian/85">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
