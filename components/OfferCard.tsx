"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Offer } from "@/types";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { categories } from "@/data/products";

interface OfferCardProps {
  offer: Offer;
  delay?: number;
}

export default function OfferCard({ offer }: OfferCardProps) {
  const { t, lang } = useLang();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const { product, discountPercent } = offer;

  const name = lang === "ar" ? product.nameAr : product.nameEn;
  const categoryEntry = categories.find((c) => c.id === product.category);
  const categoryLabel = categoryEntry
    ? lang === "ar"
      ? categoryEntry.labelAr
      : categoryEntry.labelEn
    : product.category;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, product.sizes[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="tile-dark group h-full">
      <Link href={`/products/${product.id}`} className="block relative">
        {/* Discount tag */}
        <span className="absolute top-4 start-4 z-10 bg-crimson text-ivory eyebrow text-[9px] px-3 py-1.5 rounded-full">
          −{discountPercent}%
        </span>

        <div
          className="relative overflow-hidden aspect-[4/5] flex items-center justify-center"
          style={{ background: "radial-gradient(ellipse at 50% 35%, rgba(154,37,49,0.18) 0%, transparent 60%), #FBFBF9" }}
        >
          <Image src={product.image} alt={name} fill className="tile-img object-contain p-8" />
        </div>
      </Link>

      <div className="flex flex-col flex-1 px-5 pt-5 pb-5">
        <p className="eyebrow text-crimson-light text-[9px] mb-2">{categoryLabel}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="product-name text-xl text-obsidian leading-tight hover:text-crimson-light transition-colors" lang={lang}>
            {name}
          </h3>
        </Link>

        <div className="mt-3 flex items-baseline gap-3">
          <span className="display text-xl text-sand" style={{ fontWeight: 500 }}>
            {product.price.toLocaleString()}
            <span className="font-body text-[11px] text-obsidian/40 ms-1.5 tracking-widest">
              {t.details.inEgp}
            </span>
          </span>
          {product.originalPrice && (
            <span className="font-body text-sm text-obsidian/30 line-through">
              {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button onClick={handleAdd} className="mt-auto pt-5 w-full">
          <span className={`btn-pill w-full !py-3 !text-[10px] ${added ? "!bg-crimson-dark !border-crimson-dark" : ""}`}>
            {added ? "✓ " + t.products.addToCart : t.products.addToCart}
          </span>
        </button>
      </div>
    </div>
  );
}
