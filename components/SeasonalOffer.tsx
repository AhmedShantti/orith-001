"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { offers } from "@/data/products";
import Reveal from "./Reveal";

/**
 * ZORVYN seasonal banner — huge centered Cinzel headline, a single
 * spotlit offer flacon flanked by circular controls, and a BUY NOW pill.
 */
export default function SeasonalOffer() {
  const { t, lang, dir } = useLang();
  const [index, setIndex] = useState(0);

  const offer = offers[index];
  const product = offer.product;
  const name = lang === "ar" ? product.nameAr : product.nameEn;

  const move = (d: 1 | -1) => {
    setIndex((i) => (i + d + offers.length) % offers.length);
  };

  return (
    <section className="bg-noir relative overflow-hidden py-24 sm:py-32">
      <div className="max-w-[1300px] mx-auto px-6 lg:px-10">
        <Reveal className="text-center mb-4">
          <p className="eyebrow text-crimson-light mb-6">{t.offers.limitedTime}</p>
          <h2
            className="display text-obsidian text-4xl sm:text-6xl lg:text-7xl leading-[0.95]"
            style={{ fontWeight: 700 }}
          >
            {lang === "ar" ? (
              <>احصل على خصم {offer.discountPercent}%<br />على عطر الموسم</>
            ) : (
              <>GET {offer.discountPercent}% OFF<br />SEASONAL PRODUCT</>
            )}
          </h2>
        </Reveal>

        {/* Flacon + controls */}
        <div className="flex items-center justify-center gap-4 sm:gap-10 mt-10">
          <button className="carousel-arrow" onClick={() => move(-1)} aria-label="Previous offer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d={dir === "rtl" ? "M5 12h14M12 5l7 7-7 7" : "M19 12H5M12 19l-7-7 7-7"} />
            </svg>
          </button>

          <Link
            href={`/products/${product.id}`}
            className="bottle-glow relative w-[200px] h-[300px] sm:w-[260px] sm:h-[380px] flex items-center justify-center group"
          >
            <span className="absolute -top-6 z-20 eyebrow text-[10px] px-3 py-1.5 rounded-full bg-crimson text-ivory">
              −{offer.discountPercent}%
            </span>
            <Image
              key={product.id}
              src={product.image}
              alt={name}
              fill
              sizes="260px"
              className="object-contain relative z-10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)] group-hover:scale-105 transition-transform duration-700"
            />
          </Link>

          <button className="carousel-arrow" onClick={() => move(1)} aria-label="Next offer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d={dir === "rtl" ? "M19 12H5M12 19l-7-7 7-7" : "M5 12h14M12 5l7 7-7 7"} />
            </svg>
          </button>
        </div>

        {/* Name, price, CTA */}
        <div className="text-center mt-8 flex flex-col items-center">
          <p className="product-name text-2xl text-obsidian mb-2" lang={lang}>{name}</p>
          <div className="flex items-baseline gap-3 mb-7">
            <span className="display text-2xl text-sand" style={{ fontWeight: 500 }}>
              {product.price.toLocaleString()}
              <span className="font-body text-[11px] text-obsidian/40 ms-1.5 tracking-widest">{t.details.inEgp}</span>
            </span>
            {product.originalPrice && (
              <span className="font-body text-sm text-obsidian/30 line-through">
                {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <Link href={`/products/${product.id}`} className="btn-pill">
            {lang === "ar" ? "اشتري الآن" : "Buy Now"}
          </Link>
        </div>
      </div>
    </section>
  );
}
