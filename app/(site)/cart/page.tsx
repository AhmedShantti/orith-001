"use client";
import React from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";
import Emblem from "@/components/Emblem";

export default function CartPage() {
  const { t, lang, dir } = useLang();
  const { items, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="page-transition pt-32 pb-24 min-h-screen bg-noir flex items-center justify-center">
        <div className="text-center max-w-sm mx-auto px-4">
          <div className="flex justify-center mb-8">
            <Emblem size={48} className="text-obsidian/20" />
          </div>

          <h1 className="display text-4xl sm:text-5xl text-obsidian mb-5" style={{ fontWeight: 500 }}>
            {t.cart.empty}
          </h1>
          <p className="accent-serif text-obsidian/55 text-lg leading-relaxed mb-10">
            {t.cart.emptyDesc}
          </p>
          <Link href="/products" className="btn-pill">
            {t.cart.shopNow}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-transition pt-24 pb-24 min-h-screen bg-noir" dir={dir}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 mt-4 border-b border-obsidian/12 pb-8">
          <p className="eyebrow text-crimson-light mb-4">{t.cart.yourOrder}</p>
          <h1 className="display text-5xl sm:text-6xl text-obsidian" style={{ fontWeight: 700 }}>
            {t.cart.title}
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map((item) => (
              <CartItem
                key={`${item.product.id}-${item.selectedSize}`}
                item={item}
              />
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#FBFBF9] border border-obsidian/12 rounded-2xl p-8 sticky top-28">
              <h3 className="display text-2xl text-obsidian mb-6" style={{ fontWeight: 500 }}>
                {t.cart.orderSummary}
              </h3>

              {/* Item list */}
              <div className="flex flex-col gap-3 mb-6">
                {items.map((item) => {
                  const name =
                    lang === "ar" ? item.product.nameAr : item.product.nameEn;
                  return (
                    <div
                      key={`${item.product.id}-${item.selectedSize}`}
                      className="flex justify-between items-center"
                    >
                      <span className="text-xs font-body text-obsidian/60 flex-1 truncate">
                        {name} ({item.selectedSize}) x{item.quantity}
                      </span>
                      <span className="text-xs font-body text-obsidian/80 ms-2">
                        {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-obsidian/12 mb-6" />

              {/* Subtotal */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-body text-obsidian/50 tracking-wider">
                  {t.cart.subtotal}
                </span>
                <span className="font-body text-sm text-obsidian">
                  {totalPrice.toLocaleString()} {t.details.inEgp}
                </span>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-8">
                <span className="font-body font-medium text-obsidian tracking-wider text-sm uppercase">
                  {t.cart.total}
                </span>
                <span
                  className="font-display text-3xl font-light text-sand"
                  style={{ fontFamily: "var(--font-cinzel)" }}
                >
                  {totalPrice.toLocaleString()}
                  <span className="text-sm font-body text-obsidian/50 ms-1">
                    {t.details.inEgp}
                  </span>
                </span>
              </div>

              {/* Checkout button */}
              <Link href="/checkout" className="btn-pill w-full flex justify-center text-center">
                {t.cart.proceedCheckout}
              </Link>

              {/* Continue shopping */}
              <Link href="/products" className="btn-pill-ghost w-full mt-3 flex justify-center text-center">
                {t.cart.continueShopping}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
