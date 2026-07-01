"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { useLang } from "@/context/LanguageContext";
import DarkProductCard from "./DarkProductCard";
import Reveal from "./Reveal";

/**
 * ZORVYN-style product band: a giant centered Cinzel heading over a
 * horizontally-scrollable row of dark product cards, with circular
 * prev/next controls. Used for "Most Loved" and "Daily" sections.
 */
export default function ProductCarousel({
  title,
  titleAr,
  items,
  viewAllHref = "/products",
  className = "bg-noir-flat",
}: {
  title: string;
  titleAr?: string;
  items: Product[];
  viewAllHref?: string;
  className?: string;
}) {
  const { lang, dir } = useLang();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const amount = (el.clientWidth * 0.8) * (dir === "rtl" ? -direction : direction);
    el.scrollBy({ left: amount, behavior: "smooth" });
  };

  const heading = lang === "ar" && titleAr ? titleAr : title;

  return (
    <section className={`${className} py-24 sm:py-32 overflow-hidden`}>
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <Reveal className="text-center mb-14">
          <h2
            className="display text-obsidian text-4xl sm:text-6xl lg:text-7xl"
            style={{ fontWeight: 700 }}
          >
            {heading}
          </h2>
        </Reveal>

        <Reveal delay={1}>
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x scrollbar-hide"
            style={{ scrollbarWidth: "none" }}
          >
            {items.map((p) => (
              <div
                key={p.id}
                className="snap-start flex-shrink-0 w-[82vw] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
              >
                <DarkProductCard product={p} />
              </div>
            ))}
          </div>
        </Reveal>

        {/* Controls + view all */}
        <div className="flex items-center justify-center gap-5 mt-12">
          <button className="carousel-arrow" onClick={() => scroll(-1)} aria-label="Previous">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d={dir === "rtl" ? "M5 12h14M12 5l7 7-7 7" : "M19 12H5M12 19l-7-7 7-7"} />
            </svg>
          </button>
          <Link href={viewAllHref} className="eyebrow text-[10px] text-obsidian/60 hover:text-crimson-light transition-colors">
            {lang === "ar" ? "عرض الكل" : "View All"}
          </Link>
          <button className="carousel-arrow" onClick={() => scroll(1)} aria-label="Next">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d={dir === "rtl" ? "M19 12H5M12 19l-7-7 7-7" : "M5 12h14M12 5l7 7-7 7"} />
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
