"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/context/LanguageContext";
import { products } from "@/data/products";
import Emblem from "./Emblem";

// Hero spotlights the first 8 of the catalog. Full 31-item collection lives at /products.
const HERO_BOTTLES = products.slice(0, 8);

export default function Hero() {
  const { t, lang, dir } = useLang();
  const [selected, setSelected] = useState(0);

  const selectedProduct = HERO_BOTTLES[selected];
  const selectedName =
    lang === "ar" ? selectedProduct.nameAr : selectedProduct.nameEn;
  const selectedDesc =
    lang === "ar" ? selectedProduct.descriptionAr : selectedProduct.descriptionEn;

  return (
    <section className="bg-noir relative min-h-screen flex flex-col overflow-hidden text-obsidian">
      {/* Vignette top + bottom */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black to-transparent pointer-events-none z-[2]" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none z-[2]" />

      {/* ===== Stage: wordmark across the top, bottle grounded in front ===== */}
      <div className="relative flex-1">
        {/* Wordmark spread edge-to-edge across the top — bottle overlaps the middle */}
        <div className="absolute inset-x-0 top-[14%] px-5 sm:px-10 lg:px-14 pointer-events-none select-none z-0">
          <div
            className="display leading-[0.85] text-obsidian/90 flex justify-between w-full"
            style={{
              fontFamily: "var(--font-cinzel)",
              fontWeight: 400,
              fontSize: "clamp(3.5rem, 17vw, 15rem)",
            }}
            aria-label="ORITH"
          >
            <span>O</span>
            <span>R</span>
            <span>I</span>
            <span>T</span>
            <span>H</span>
          </div>
        </div>

        {/* Featured bottle — large, centered, grounded; cap overlaps the letters */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-10 h-[74vh] sm:h-[78vh] w-[min(400px,80vw)]">
          <div className="bottle-glow relative w-full h-full flex items-end justify-center">
            <Image
              key={selectedProduct.id}
              src={selectedProduct.image}
              alt={selectedName}
              fill
              priority
              sizes="(max-width: 640px) 80vw, 400px"
              className="object-contain relative z-10 drop-shadow-[0_40px_70px_rgba(0,0,0,0.75)] animate-[fadeIn_0.6s_ease]"
            />
          </div>
        </div>

        {/* Left copy — paragraph + SHOP NOW pill, in the dark margin (ZORVYN) */}
        <div className="absolute z-20 top-[48%] start-6 lg:start-14 max-w-[215px] hidden lg:block">
          <p className="eyebrow text-crimson-light mb-4">
            {lang === "ar" ? "بيت العطور" : "Maison de Parfum"}
          </p>
          <p className="font-body text-[13px] text-obsidian/60 leading-relaxed mb-7">
            {selectedDesc.length > 135 ? selectedDesc.slice(0, 132) + "…" : selectedDesc}
          </p>
          <Link href={`/products/${selectedProduct.id}`} className="btn-pill mb-6">
            {lang === "ar" ? "تسوق الآن" : "Shop Now"}
          </Link>
          <p className="product-name text-lg text-obsidian/90 leading-tight mt-2" lang={lang}>
            {selectedName}
          </p>
          <p className="display text-base text-sand mt-1" style={{ fontWeight: 500 }}>
            {selectedProduct.price.toLocaleString()}
            <span className="font-body text-[10px] text-obsidian/40 ms-1.5 tracking-widest">
              {t.details.inEgp}
            </span>
          </p>
        </div>

        {/* Emblem badge bottom-start (ZORVYN circular logo cue) */}
        <div className="absolute bottom-6 start-6 z-20 w-12 h-12 rounded-full border border-obsidian/15 items-center justify-center hidden lg:flex">
          <Emblem size={22} className="text-crimson-light" />
        </div>

        {/* Prev / next + dot indicators bottom-center (replaces thumbnail rail) */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          <button
            onClick={() => setSelected((s) => (s - 1 + HERO_BOTTLES.length) % HERO_BOTTLES.length)}
            className="text-obsidian/40 hover:text-crimson-light transition-colors"
            aria-label="Previous bottle"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d={dir === "rtl" ? "M5 12h14M12 5l7 7-7 7" : "M19 12H5M12 19l-7-7 7-7"} />
            </svg>
          </button>
          <div className="flex items-center gap-1.5">
            {HERO_BOTTLES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                aria-label={`Select bottle ${i + 1}`}
                className={`h-px transition-all duration-500 ${
                  i === selected ? "w-7 bg-crimson-light" : "w-3 bg-ivory/20 hover:bg-ivory/40"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setSelected((s) => (s + 1) % HERO_BOTTLES.length)}
            className="text-obsidian/40 hover:text-crimson-light transition-colors"
            aria-label="Next bottle"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d={dir === "rtl" ? "M19 12H5M12 19l-7-7 7-7" : "M5 12h14M12 5l7 7-7 7"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile + tablet copy (stacked, below the stage) */}
      <div className="relative z-20 lg:hidden flex flex-col items-center text-center px-6 mb-6">
        <p className="product-name text-2xl text-obsidian mb-2" lang={lang}>{selectedName}</p>
        <p className="font-body text-xs text-obsidian/55 leading-relaxed max-w-xs mb-5">
          {selectedDesc.length > 120 ? selectedDesc.slice(0, 117) + "…" : selectedDesc}
        </p>
        <Link href={`/products/${selectedProduct.id}`} className="btn-pill">
          {lang === "ar" ? "تسوق الآن" : "Shop Now"}
        </Link>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
