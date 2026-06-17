"use client";
import React from "react";
import { useLang } from "@/context/LanguageContext";

const CUES_EN = ["OUD", "L'AMOUR", "EXTRAIT", "MAISON", "EST·1995", "ESSENCE"];
const CUES_AR = ["عود", "لامور", "إكستريه", "ميزون", "١٩٩٥", "جوهر"];

export default function PlusMarquee() {
  const { lang } = useLang();
  const cues = lang === "ar" ? CUES_AR : CUES_EN;
  const loop = [...cues, ...cues, ...cues, ...cues];

  return (
    <div className="bg-noir-warm border-y border-ivory/10 py-6 plus-marquee">
      <div className="plus-marquee-track">
        {loop.map((c, i) => (
          <span key={i} className="plus-marquee-item text-ivory/85">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}
