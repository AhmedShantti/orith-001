"use client";
import React from "react";
import { useLang } from "@/context/LanguageContext";
import { offers } from "@/data/products";
import OfferCard from "@/components/OfferCard";

export default function OffersPage() {
  const { t, lang, dir } = useLang();
  const isAr = lang === "ar";

  const infoCards = [
    {
      n: "01",
      title: isAr ? "توصيل مجاني" : "Complimentary Delivery",
      desc: isAr ? "للطلبات فوق 2,000 جنيه داخل القاهرة" : "On orders above 2,000 EGP in Cairo",
    },
    {
      n: "02",
      title: isAr ? "تغليف هدايا فاخر" : "Maison Gift Wrapping",
      desc: isAr ? "كل طلب يُغلّف ويُختم يدوياً" : "Every order, hand-finished and sealed",
    },
    {
      n: "03",
      title: isAr ? "إرجاع مدروس" : "Considered Returns",
      desc: isAr ? "سياسة إرجاع خلال 7 أيام للمنتجات المغلقة" : "7-day return policy on sealed items",
    },
  ];

  return (
    <div className="page-transition pt-32 pb-28 min-h-screen bg-noir" dir={dir}>
      {/* Header */}
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 mb-12">
        <div className="border-b border-obsidian/12 pb-10">
          <p className="eyebrow text-crimson-light mb-5">{isAr ? "مختارات المنزل" : "Maison Selection"}</p>
          <h1 className="display text-5xl sm:text-6xl lg:text-7xl text-obsidian" style={{ fontWeight: 700 }}>
            {t.offers.title}
          </h1>
          <p className="accent-serif text-obsidian/55 text-lg mt-4 max-w-md">
            {t.offers.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        {/* Offers banner — crimson silk */}
        <div className="bg-silk text-obsidian p-10 sm:p-16 mb-14 rounded-2xl relative overflow-hidden">
          <span className="section-watermark" style={{ color: "transparent", WebkitTextStroke: "1px rgba(246,246,243,0.06)" }} aria-hidden>SALE</span>
          <div className="relative z-10 text-center">
            <p className="eyebrow text-obsidian/60 mb-5">{t.offers.limitedTime}</p>
            <h2 className="display text-4xl sm:text-6xl text-obsidian" style={{ fontWeight: 700 }}>
              {isAr ? (
                <>خصم حتى <span className="text-sand">٣٠٪</span></>
              ) : (
                <>Up to <span className="text-sand">30% Off</span></>
              )}
            </h2>
            <p className="accent-serif text-obsidian/65 text-lg sm:text-xl mt-5">
              {isAr ? "أرقى ما في المنزل، للحظة عابرة." : "The house's finest, for a fleeting moment."}
            </p>
          </div>
        </div>

        {/* Offer cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>

        {/* Info cards */}
        <div className="grid sm:grid-cols-3 border-t border-obsidian/12">
          {infoCards.map((card) => (
            <div key={card.n} className="p-10 border-b sm:border-b-0 sm:border-r last:border-r-0 border-obsidian/12">
              <p className="display text-3xl text-crimson-light/40 mb-4">{card.n}</p>
              <h4 className="display text-xl text-obsidian mb-3" style={{ fontWeight: 500 }}>{card.title}</h4>
              <p className="font-body text-sm text-obsidian/50 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
