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
              className="display text-obsidian text-5xl sm:text-6xl lg:text-7xl mb-8"
              style={{ fontWeight: 700, lineHeight: 0.95 }}
            >
              {lang === "ar" ? (
                <>من<br />نحن</>
              ) : (
                <>ABOUT<br />US</>
              )}
            </h2>
          </Reveal>
          <Reveal delay={1}>
            {lang === "ar" ? (
              <div className="font-body text-obsidian/55 text-base leading-relaxed max-w-md mb-9 space-y-4">
                <p>
                  وُلدت أوريث من القوة الهادئة التي تحملها البصمة الخاصة. ذلك
                  العطر الذي يبقى في الذاكرة. ذلك المنتج الذي تعود إليه دائمًا.
                  ذلك الاختيار الذي تشعر أنه صُنع من أجلك.
                </p>
                <p>
                  من هذه الفكرة، نشأت أوريث — مكان للعطور الأصلية وأساسيات الجمال
                  التي لا تُختار بالصدفة، بل بالذوق والثقة والقصد.
                </p>
                <p>
                  نؤمن بأن الجمال يجب ألا يكون عشوائيًا أبدًا. بل يجب أن يكون
                  شخصيًا، راقيًا، وصادقًا مع من يحمله.
                </p>
                <p>
                  لذلك يُنتقى كل منتج في أوريث بعناية ليحمل إحساسًا وحضورًا وأثرًا
                  يدوم.
                </p>
                <p>
                  أوريث ليست عن شراء الجمال. بل عن اكتشاف ما يصبح جزءًا منك.
                </p>
              </div>
            ) : (
              <div className="font-body text-obsidian/55 text-base leading-relaxed max-w-md mb-9 space-y-4">
                <p>
                  ORITH was inspired by the quiet power of a signature. That one
                  scent people remember. That one product you keep coming back
                  to. That one choice that feels like it was made for you.
                </p>
                <p>
                  From this idea, ORITH was created—a place for original perfumes
                  and beauty essentials that are not chosen by chance, but by
                  taste, trust, and intention.
                </p>
                <p>
                  We believe beauty should never feel random. It should feel
                  personal, refined, and true to the person wearing it.
                </p>
                <p>
                  That is why every product at ORITH is carefully selected to
                  carry a feeling, a presence, and a lasting impression.
                </p>
                <p>
                  ORITH is not about buying beauty. It is about finding what
                  becomes part of you.
                </p>
              </div>
            )}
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
                "radial-gradient(ellipse at 35% 25%, rgba(154,37,49,0.7) 0%, transparent 55%), radial-gradient(ellipse at 75% 85%, rgba(44,6,11,0.95) 0%, transparent 60%), linear-gradient(135deg, #4A0910 0%, #2C060B 55%, #FBFBF9 100%)",
            }}
          >
            <div className="absolute inset-6 border border-ivory/15 rounded-xl pointer-events-none" />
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
