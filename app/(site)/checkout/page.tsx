"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import Emblem from "@/components/Emblem";

const STEPS = [
  { en: "Customer", ar: "العميل" },
  { en: "Shipping", ar: "الشحن" },
  { en: "Summary", ar: "الملخص" },
  { en: "Payment", ar: "الدفع" },
  { en: "Review", ar: "المراجعة" },
];

const copy = {
  en: {
    step: "Step 1 of 5",
    heading: "Customer Information",
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email Address",
    phone: "Phone Number",
    phonePlaceholder: "+20 1XX XXX XXXX",
    phoneHint: "Egyptian mobile number, e.g. +20 100 123 4567",
    submit: "Place Order",
    submitting: "Placing Order…",
    summary: "Order Summary",
    subtotal: "Subtotal",
    shipping: "Shipping",
    shippingCalc: "Calculating…",
    total: "Total",
    egp: "EGP",
    errRequired: "All fields are required.",
    errEmail: "Please enter a valid email address.",
    errPhone: "Please enter a valid Egyptian phone number (e.g. +20 100 123 4567).",
    errSubmit: "Something went wrong. Please try again.",
    successTitle: "Order Received",
    successDesc:
      "Thank you. Your order has been placed and our team will reach out shortly to confirm the details.",
    continueShopping: "Continue Shopping",
  },
  ar: {
    step: "الخطوة ١ من ٥",
    heading: "بيانات العميل",
    firstName: "الاسم الأول",
    lastName: "اسم العائلة",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    phonePlaceholder: "+20 1XX XXX XXXX",
    phoneHint: "رقم موبايل مصري، مثال: +20 100 123 4567",
    submit: "تأكيد الطلب",
    submitting: "جارٍ إرسال الطلب…",
    summary: "ملخص الطلب",
    subtotal: "المجموع الفرعي",
    shipping: "الشحن",
    shippingCalc: "يتم الحساب…",
    total: "الإجمالي",
    egp: "جنيه",
    errRequired: "جميع الحقول مطلوبة.",
    errEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    errPhone: "يرجى إدخال رقم هاتف مصري صحيح (مثال: +20 100 123 4567).",
    errSubmit: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    successTitle: "تم استلام الطلب",
    successDesc:
      "شكراً لك. تم تسجيل طلبك وسيتواصل معك فريقنا قريباً لتأكيد التفاصيل.",
    continueShopping: "متابعة التسوق",
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Egyptian mobile: optional +20 / 0020 / 0 prefix, then 1 and 9 digits.
const normalizePhone = (raw: string) => raw.replace(/[\s-]/g, "");
const isValidPhone = (raw: string) => {
  const p = normalizePhone(raw);
  return /^(\+?20|0)?1[0-9]{9}$/.test(p);
};

export default function CheckoutPage() {
  const { lang, dir } = useLang();
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const c = copy[lang];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const name = (p: { nameEn: string; nameAr: string }) =>
    lang === "ar" ? p.nameAr : p.nameEn;

  // Empty cart guard (skip while showing success)
  if (items.length === 0 && !done) {
    return (
      <div className="page-transition pt-32 pb-24 min-h-screen bg-noir flex items-center justify-center">
        <div className="text-center max-w-sm mx-auto px-4">
          <div className="flex justify-center mb-8">
            <Emblem size={48} className="text-ivory/20" />
          </div>
          <h1 className="display text-4xl sm:text-5xl text-ivory mb-5" style={{ fontWeight: 500 }}>
            {lang === "ar" ? "سلتك فارغة" : "Your cart is empty"}
          </h1>
          <Link href="/products" className="btn-pill">
            {c.continueShopping}
          </Link>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="page-transition pt-32 pb-24 min-h-screen bg-noir flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="flex justify-center mb-8">
            <Emblem size={48} className="text-crimson-light" />
          </div>
          <p className="eyebrow text-crimson-light mb-4">ORITH</p>
          <h1 className="display text-4xl sm:text-5xl text-ivory mb-5" style={{ fontWeight: 600 }}>
            {c.successTitle}
          </h1>
          <p className="accent-serif text-ivory/55 text-lg leading-relaxed mb-10">
            {c.successDesc}
          </p>
          <Link href="/products" className="btn-pill">
            {c.continueShopping}
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
      return setError(c.errRequired);
    }
    if (!EMAIL_RE.test(email.trim())) return setError(c.errEmail);
    if (!isValidPhone(phone)) return setError(c.errPhone);

    setSubmitting(true);
    try {
      const customerName = `${firstName.trim()} ${lastName.trim()}`;
      // One order record per cart line, attached to the same customer.
      for (const item of items) {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName,
            customerEmail: email.trim(),
            customerPhone: normalizePhone(phone),
            productId: item.product.id,
            size: item.selectedSize,
            quantity: item.quantity,
            status: "pending",
          }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error ?? "Failed");
        }
      }
      clearCart();
      setDone(true);
    } catch {
      setError(c.errSubmit);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-transition pt-28 pb-24 min-h-screen bg-noir" dir={dir}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Step progress */}
        <div className="flex items-center justify-between mb-16 mt-2 overflow-x-auto">
          {STEPS.map((s, i) => {
            const num = i + 1;
            const active = num === 1;
            return (
              <React.Fragment key={s.en}>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className={`flex items-center justify-center w-8 h-8 rounded-full border text-xs font-body ${
                      active
                        ? "bg-crimson border-crimson text-ivory"
                        : "border-ivory/25 text-ivory/35"
                    }`}
                  >
                    {num}
                  </span>
                  <span
                    className={`eyebrow text-[10px] hidden sm:block ${
                      active ? "text-ivory" : "text-ivory/35"
                    }`}
                  >
                    {lang === "ar" ? s.ar : s.en}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <span className="flex-1 h-px bg-ivory/15 mx-3 min-w-[16px]" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-crimson-light mb-4">{c.step}</p>
            <h1
              className="display text-4xl sm:text-5xl text-ivory mb-10"
              style={{ fontWeight: 700 }}
            >
              {c.heading}
            </h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              <div className="grid sm:grid-cols-2 gap-7">
                <Field
                  label={c.firstName}
                  value={firstName}
                  onChange={setFirstName}
                  autoComplete="given-name"
                />
                <Field
                  label={c.lastName}
                  value={lastName}
                  onChange={setLastName}
                  autoComplete="family-name"
                />
              </div>

              <Field
                label={c.email}
                value={email}
                onChange={setEmail}
                type="email"
                autoComplete="email"
              />

              <div>
                <Field
                  label={c.phone}
                  value={phone}
                  onChange={setPhone}
                  type="tel"
                  placeholder={c.phonePlaceholder}
                  autoComplete="tel"
                />
                <p className="font-body text-xs text-ivory/40 mt-2">{c.phoneHint}</p>
              </div>

              {error && (
                <p className="eyebrow text-[10px] text-crimson-light tracking-widest">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-pill w-full mt-2 disabled:opacity-50"
              >
                {submitting ? c.submitting : c.submit}
              </button>
            </form>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#15100F] border border-ivory/12 rounded-2xl p-7 sticky top-28">
              <h3 className="display text-xl text-ivory mb-6" style={{ fontWeight: 500 }}>
                {c.summary}
              </h3>

              {/* Line items */}
              <div className="flex flex-col gap-4 mb-6">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="relative w-12 h-12 flex-shrink-0 rounded-lg border border-ivory/8 overflow-hidden"
                      style={{
                        background:
                          "radial-gradient(ellipse at 50% 35%, rgba(178,58,68,0.18) 0%, transparent 65%), #100B0B",
                      }}
                    >
                      <Image
                        src={item.product.image}
                        alt={name(item.product)}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="product-name text-sm text-ivory leading-tight truncate" lang={lang}>
                        {name(item.product)}
                      </p>
                      <p className="font-body text-[11px] text-ivory/40 mt-0.5">
                        {item.selectedSize} · {item.quantity} ×{" "}
                        {item.product.price.toLocaleString()}
                      </p>
                    </div>
                    <span className="font-body text-xs text-ivory/80 whitespace-nowrap">
                      {(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="w-full h-px bg-ivory/15 mb-5" />

              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-body text-ivory/50">{c.subtotal}</span>
                <span className="font-body text-sm text-ivory">
                  {totalPrice.toLocaleString()} {c.egp}
                </span>
              </div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-body text-ivory/50">{c.shipping}</span>
                <span className="font-body text-sm text-ivory/50 italic">
                  {c.shippingCalc}
                </span>
              </div>

              <div className="w-full h-px bg-ivory/15 mb-5" />

              <div className="flex justify-between items-center">
                <span className="font-body font-medium text-ivory tracking-wider text-sm uppercase">
                  {c.total}
                </span>
                <span
                  className="font-display text-2xl font-light text-sand"
                  style={{ fontFamily: "var(--font-cinzel)" }}
                >
                  {totalPrice.toLocaleString()}
                  <span className="text-xs font-body text-ivory/50 ms-1">{c.egp}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="eyebrow text-[10px] text-ivory/55 mb-3 block">
        {label} <span className="text-crimson-light">*</span>
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full bg-[#15100F] border border-ivory/12 rounded-xl px-4 py-3.5 text-sm font-body text-ivory placeholder-ivory/25 focus:outline-none focus:border-crimson transition-colors"
      />
    </label>
  );
}
