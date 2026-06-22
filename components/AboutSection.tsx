"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { products } from "@/data/products";
import Reveal from "./Reveal";

// Spotlight the signature flacon on a dramatic crimson field (ZORVYN "About" shot).
// Cleo — a deep crimson + gold flacon that matches the brand palette.
const SIGNATURE = products.find((p) => p.id === "17") ?? products[0];

export default function AboutSection() {
  const { lang } = useLang();
  const name = lang === "ar" ? SIGNATURE.nameAr : SIGNATURE.nameEn;

  return (
    <section className="bg-noir-warm relative overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-24 sm:py-32 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* Copy */}
        <div>
          <Reveal>
            <h2
              className="display text-ivory text-5xl sm:text-6xl lg:text-7xl mb-8"
              style={{ fontWeight: 700, lineHeight: 0.95 }}
            >
              {lang === "ar" ? (
                <>عن<br />البيت</>
              ) : (
                <>ABOUT<br />US</>
              )}
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="font-body text-ivory/55 text-base leading-relaxed max-w-md mb-9">
              {lang === "ar"
                ? "منذ عام ١٩٩٥، تصنع أوريث عطورًا خالدة بدقة وذوق رفيع. كل قارورة تعبير عن الأناقة الهادئة — مزيج فاخر من النوتات الشرقية والزهرية والخشبية صُمم ليدوم."
                : "Since 1995, ORITH has crafted timeless fragrances with precision and refinement. Every flacon is a statement of quiet elegance — a luxurious blend of oriental, floral, and woody accords made to endure."}
            </p>
          </Reveal>
          <Reveal delay={2}>
            <Link href="/products" className="btn-pill">
              {lang === "ar" ? "اقرأ المزيد" : "Read More"}
            </Link>
          </Reveal>
        </div>

        {/* Crimson-field product shot */}
        <Reveal delay={1} className="relative order-first lg:order-last">
          <div
            className="relative aspect-[4/5] rounded-2xl overflow-hidden flex items-center justify-center"
            style={{
              background:
                "radial-gradient(ellipse at 35% 25%, rgba(178,58,68,0.7) 0%, transparent 55%), radial-gradient(ellipse at 75% 85%, rgba(62,8,16,0.95) 0%, transparent 60%), linear-gradient(135deg, #5A0E16 0%, #3E0810 55%, #0C0B0A 100%)",
            }}
          >
            <div className="absolute inset-6 border border-ivory/10 rounded-xl pointer-events-none" />
            <Image
              src={SIGNATURE.image}
              alt={name}
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-contain pt-8 pb-20 px-14 relative z-10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
            />
            <span className="absolute bottom-12 start-14 z-10 product-name text-xl text-ivory" lang={lang}>
              {name}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
