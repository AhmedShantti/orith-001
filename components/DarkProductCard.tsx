"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

/**
 * ZORVYN-style dark product tile — warm-lit image on top, then name,
 * crimson pill "Add to Cart" + price. Rendered on obsidian sections.
 */
export default function DarkProductCard({ product }: { product: Product }) {
  const { t, lang } = useLang();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const name = lang === "ar" ? product.nameAr : product.nameEn;

  const badgeLabels: Record<string, string> = {
    bestseller: t.badges.bestseller,
    new: t.badges.new,
    limited: t.badges.limited,
    offer: t.badges.offer,
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, product.sizes[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="tile-dark group h-full">
      <Link href={`/products/${product.id}`} className="block relative">
        <div
          className="relative overflow-hidden aspect-[4/5] flex items-center justify-center"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(178,58,68,0.18) 0%, transparent 60%), #100B0B",
          }}
        >
          <Image
            src={product.image}
            alt={name}
            fill
            sizes="(max-width: 640px) 80vw, 360px"
            className="tile-img object-contain p-8"
          />
          {product.badge && (
            <span
              className={`absolute top-4 ${lang === "ar" ? "right-4" : "left-4"} eyebrow text-[8px] px-2.5 py-1 rounded-full bg-crimson text-ivory`}
            >
              {badgeLabels[product.badge]}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-col flex-1 px-5 pt-5 pb-5">
        <p className="eyebrow text-crimson-light text-[9px] mb-2">{product.category}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="product-name text-xl text-ivory leading-tight hover:text-crimson-light transition-colors" lang={lang}>
            {name}
          </h3>
        </Link>

        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <button
            onClick={handleAdd}
            className={`btn-pill !px-5 !py-2.5 !text-[10px] !tracking-[0.18em] ${
              added ? "!bg-obsidian !border-obsidian" : ""
            }`}
          >
            {added ? "✓ " + t.products.addToCart : t.products.addToCart}
          </button>
          <span className="display text-lg text-ivory whitespace-nowrap" style={{ fontWeight: 500 }}>
            {product.price.toLocaleString()}
            <span className="font-body text-[10px] text-ivory/40 ms-1 tracking-widest">
              {t.details.inEgp}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
