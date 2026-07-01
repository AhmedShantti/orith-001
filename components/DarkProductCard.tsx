"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { ingredientsForProduct } from "@/data/ingredients";
import { categories } from "@/data/products";
import Emblem from "@/components/Emblem";

/**
 * ZORVYN-style dark product tile — warm-lit image on top, then name,
 * crimson pill "Add to Cart" + price. Rendered on obsidian sections.
 */
export default function DarkProductCard({ product }: { product: Product }) {
  const { t, lang } = useLang();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const name = lang === "ar" ? product.nameAr : product.nameEn;
  const ingredients = ingredientsForProduct(product);
  const categoryEntry = categories.find((c) => c.id === product.category);
  const categoryLabel = categoryEntry
    ? lang === "ar"
      ? categoryEntry.labelAr
      : categoryEntry.labelEn
    : product.category;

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
              "radial-gradient(ellipse at 50% 35%, rgba(154,37,49,0.18) 0%, transparent 60%), #FBFBF9",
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
        <p className="eyebrow text-crimson-light text-[9px] mb-2">{categoryLabel}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="product-name text-xl text-obsidian leading-tight hover:text-crimson-light transition-colors" lang={lang}>
            {name}
          </h3>
        </Link>

        {/* Ingredients */}
        {ingredients.length > 0 && (
          <div className="flex justify-between gap-1 mt-4">
            {ingredients.map((ing) => (
              <div key={ing.key} className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
                <div
                  className="relative w-9 h-9 rounded-full border border-obsidian/10 overflow-hidden flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 40%, rgba(154,37,49,0.20) 0%, transparent 65%), #FBFBF9",
                  }}
                >
                  {ing.src ? (
                    <Image
                      src={ing.src}
                      alt={lang === "ar" ? ing.labelAr : ing.labelEn}
                      fill
                      sizes="36px"
                      className="object-contain p-1"
                    />
                  ) : (
                    <Emblem size={14} className="text-crimson-light/55" />
                  )}
                </div>
                <span className="text-[8px] font-body text-obsidian/50 text-center tracking-wide truncate w-full">
                  {lang === "ar" ? ing.labelAr : ing.labelEn}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <button
            onClick={handleAdd}
            className={`btn-pill !px-5 !py-2.5 !text-[10px] !tracking-[0.18em] ${
              added ? "!bg-crimson-dark !border-crimson-dark" : ""
            }`}
          >
            {added ? "✓ " + t.products.addToCart : t.products.addToCart}
          </button>
          <span className="display text-lg text-obsidian whitespace-nowrap" style={{ fontWeight: 500 }}>
            {product.price.toLocaleString()}
            <span className="font-body text-[10px] text-obsidian/40 ms-1 tracking-widest">
              {t.details.inEgp}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
