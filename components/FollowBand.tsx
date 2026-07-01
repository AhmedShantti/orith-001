"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { products } from "@/data/products";
import Reveal from "./Reveal";

// A row of five flacons (ZORVYN's "Follow" gallery strip) — links into the grid.
const GALLERY = [products[27], products[5], products[21], products[2], products[8]];

export default function FollowBand() {
  const { lang } = useLang();

  return (
    <section className="bg-noir-flat pt-20 sm:pt-24 pb-2">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <Reveal className="text-center mb-9">
          <h2 className="display text-obsidian text-3xl sm:text-5xl" style={{ fontWeight: 600, letterSpacing: "0.04em" }}>
            {lang === "ar" ? "تابع أوريث" : "FOLLOW ORITH"}
          </h2>
        </Reveal>

        <Reveal delay={1}>
          {/* Full-width band of 5 tall portrait cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
            {GALLERY.map((p, i) => {
              const name = lang === "ar" ? p.nameAr : p.nameEn;
              return (
                <Link
                  key={p.id}
                  href={`/products/${p.id}`}
                  className={`group relative aspect-[3/4] rounded-lg overflow-hidden ${
                    i === 4 ? "hidden lg:block" : ""
                  }`}
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 30%, rgba(154,37,49,0.35) 0%, transparent 62%), linear-gradient(160deg, #FBFBF9 0%, #FBFBF9 70%)",
                  }}
                >
                  <Image
                    src={p.image}
                    alt={name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
                    className="object-contain p-6 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-ivory/85 to-transparent">
                    <span className="product-name text-sm text-obsidian" lang={lang}>{name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
