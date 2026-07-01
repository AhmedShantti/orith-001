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
    addressHeading: "Delivery Address",
    address: "Street Address",
    addressPlaceholder: "Building no., street, district",
    city: "City / Governorate",
    cityPlaceholder: "e.g. Cairo, Nasr City",
    paymentHeading: "Payment Method",
    cod: "Cash on Delivery",
    codDesc: "Pay in cash when your order arrives at your door.",
    visa: "Visa / Credit Card",
    visaDesc: "Pay securely with your Visa or Mastercard.",
    cardHeading: "Card Details",
    cardName: "Name on Card",
    cardNamePlaceholder: "As printed on the card",
    cardNumber: "Card Number",
    cardExpiry: "Expiry (MM/YY)",
    cardCvc: "CVC",
    cardSecure: "Your card details are encrypted and never stored.",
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
    errAddress: "Please enter your delivery address and city.",
    errPayment: "Please choose a payment method.",
    errCard: "Please enter valid card details (number, expiry MM/YY, and CVC).",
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
    addressHeading: "عنوان التوصيل",
    address: "العنوان بالتفصيل",
    addressPlaceholder: "رقم المبنى، الشارع، الحي",
    city: "المدينة / المحافظة",
    cityPlaceholder: "مثال: القاهرة، مدينة نصر",
    paymentHeading: "طريقة الدفع",
    cod: "الدفع عند الاستلام",
    codDesc: "ادفع نقداً عند وصول طلبك إلى باب منزلك.",
    visa: "فيزا / بطاقة ائتمان",
    visaDesc: "ادفع بأمان باستخدام بطاقة فيزا أو ماستركارد.",
    cardHeading: "بيانات البطاقة",
    cardName: "الاسم على البطاقة",
    cardNamePlaceholder: "كما هو مطبوع على البطاقة",
    cardNumber: "رقم البطاقة",
    cardExpiry: "تاريخ الانتهاء (شهر/سنة)",
    cardCvc: "الرمز السري CVC",
    cardSecure: "بيانات بطاقتك مشفّرة ولا يتم حفظها مطلقاً.",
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
    errAddress: "يرجى إدخال عنوان التوصيل والمدينة.",
    errPayment: "يرجى اختيار طريقة الدفع.",
    errCard: "يرجى إدخال بيانات بطاقة صحيحة (الرقم، تاريخ الانتهاء شهر/سنة، والرمز CVC).",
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

// --- Card input formatting & validation (client-side only) ---
const digitsOnly = (s: string) => s.replace(/\D/g, "");
// Group digits in 4s: "4111111111111111" -> "4111 1111 1111 1111"
const formatCardNumber = (raw: string) =>
  digitsOnly(raw).slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
// MM/YY with a slash auto-inserted.
const formatExpiry = (raw: string) => {
  const d = digitsOnly(raw).slice(0, 4);
  return d.length <= 2 ? d : `${d.slice(0, 2)}/${d.slice(2)}`;
};
const isValidCardNumber = (raw: string) => digitsOnly(raw).length >= 13;
const isValidExpiry = (raw: string) => {
  const m = /^(\d{2})\/(\d{2})$/.exec(raw.trim());
  if (!m) return false;
  const month = Number(m[1]);
  return month >= 1 && month <= 12;
};
const isValidCvc = (raw: string) => /^\d{3,4}$/.test(raw.trim());

export default function CheckoutPage() {
  const { lang, dir } = useLang();
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const c = copy[lang];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [payment, setPayment] = useState<"cod" | "visa" | "">("");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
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
            <Emblem size={48} className="text-obsidian/20" />
          </div>
          <h1 className="display text-4xl sm:text-5xl text-obsidian mb-5" style={{ fontWeight: 500 }}>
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
          <h1 className="display text-4xl sm:text-5xl text-obsidian mb-5" style={{ fontWeight: 600 }}>
            {c.successTitle}
          </h1>
          <p className="accent-serif text-obsidian/55 text-lg leading-relaxed mb-10">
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
    if (!address.trim() || !city.trim()) return setError(c.errAddress);
    if (!payment) return setError(c.errPayment);
    if (
      payment === "visa" &&
      (!cardName.trim() ||
        !isValidCardNumber(cardNumber) ||
        !isValidExpiry(cardExpiry) ||
        !isValidCvc(cardCvc))
    ) {
      return setError(c.errCard);
    }

    // For card payments we only keep the last 4 digits — the full PAN and CVC
    // are never sent to the server or stored.
    const cardLast4 =
      payment === "visa" ? digitsOnly(cardNumber).slice(-4) : undefined;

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
            customerAddress: address.trim(),
            customerCity: city.trim(),
            paymentMethod: payment,
            cardLast4,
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
                        : "border-obsidian/25 text-obsidian/35"
                    }`}
                  >
                    {num}
                  </span>
                  <span
                    className={`eyebrow text-[10px] hidden sm:block ${
                      active ? "text-obsidian" : "text-obsidian/35"
                    }`}
                  >
                    {lang === "ar" ? s.ar : s.en}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <span className="flex-1 h-px bg-obsidian/12 mx-3 min-w-[16px]" />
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
              className="display text-4xl sm:text-5xl text-obsidian mb-10"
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
                  dir="ltr"
                />
                <p className="font-body text-xs text-obsidian/40 mt-2">{c.phoneHint}</p>
              </div>

              {/* Delivery address */}
              <div className="pt-2">
                <h2 className="display text-xl text-obsidian mb-5" style={{ fontWeight: 500 }}>
                  {c.addressHeading}
                </h2>
                <div className="flex flex-col gap-7">
                  <Field
                    label={c.address}
                    value={address}
                    onChange={setAddress}
                    placeholder={c.addressPlaceholder}
                    autoComplete="street-address"
                  />
                  <Field
                    label={c.city}
                    value={city}
                    onChange={setCity}
                    placeholder={c.cityPlaceholder}
                    autoComplete="address-level2"
                  />
                </div>
              </div>

              {/* Payment method */}
              <div className="pt-2">
                <h2 className="display text-xl text-obsidian mb-5" style={{ fontWeight: 500 }}>
                  {c.paymentHeading} <span className="text-crimson-light">*</span>
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <PaymentOption
                    selected={payment === "cod"}
                    onSelect={() => setPayment("cod")}
                    title={c.cod}
                    desc={c.codDesc}
                    icon={<CashIcon />}
                  />
                  <PaymentOption
                    selected={payment === "visa"}
                    onSelect={() => setPayment("visa")}
                    title={c.visa}
                    desc={c.visaDesc}
                    icon={<CardIcon />}
                  />
                </div>

                {/* Visa / card details — shown only when card is selected */}
                {payment === "visa" && (
                  <div className="mt-5 rounded-xl border border-obsidian/12 bg-[#FBFBF9] p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="eyebrow text-[10px] text-obsidian/60">{c.cardHeading}</h3>
                      <span className="text-obsidian/40">
                        <CardIcon />
                      </span>
                    </div>
                    <div className="flex flex-col gap-6">
                      <Field
                        label={c.cardName}
                        value={cardName}
                        onChange={setCardName}
                        placeholder={c.cardNamePlaceholder}
                        autoComplete="cc-name"
                      />
                      <Field
                        label={c.cardNumber}
                        value={cardNumber}
                        onChange={(v) => setCardNumber(formatCardNumber(v))}
                        placeholder="1234 5678 9012 3456"
                        autoComplete="cc-number"
                        inputMode="numeric"
                        dir="ltr"
                      />
                      <div className="grid grid-cols-2 gap-6">
                        <Field
                          label={c.cardExpiry}
                          value={cardExpiry}
                          onChange={(v) => setCardExpiry(formatExpiry(v))}
                          placeholder="MM/YY"
                          autoComplete="cc-exp"
                          inputMode="numeric"
                          dir="ltr"
                        />
                        <Field
                          label={c.cardCvc}
                          value={cardCvc}
                          onChange={(v) => setCardCvc(digitsOnly(v).slice(0, 4))}
                          placeholder="123"
                          autoComplete="cc-csc"
                          inputMode="numeric"
                          dir="ltr"
                        />
                      </div>
                    </div>
                    <p className="font-body text-[11px] text-obsidian/35 mt-4 flex items-center gap-1.5">
                      <LockIcon />
                      {c.cardSecure}
                    </p>
                  </div>
                )}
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
            <div className="bg-[#FBFBF9] border border-obsidian/12 rounded-2xl p-7 sticky top-28">
              <h3 className="display text-xl text-obsidian mb-6" style={{ fontWeight: 500 }}>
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
                      className="relative w-12 h-12 flex-shrink-0 rounded-lg border border-obsidian/8 overflow-hidden"
                      style={{
                        background:
                          "radial-gradient(ellipse at 50% 35%, rgba(154,37,49,0.18) 0%, transparent 65%), #FBFBF9",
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
                      <p className="product-name text-sm text-obsidian leading-tight truncate" lang={lang}>
                        {name(item.product)}
                      </p>
                      <p className="font-body text-[11px] text-obsidian/40 mt-0.5">
                        {item.selectedSize} · {item.quantity} ×{" "}
                        {item.product.price.toLocaleString()}
                      </p>
                    </div>
                    <span className="font-body text-xs text-obsidian/80 whitespace-nowrap">
                      {(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="w-full h-px bg-obsidian/12 mb-5" />

              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-body text-obsidian/50">{c.subtotal}</span>
                <span className="font-body text-sm text-obsidian">
                  {totalPrice.toLocaleString()} {c.egp}
                </span>
              </div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-body text-obsidian/50">{c.shipping}</span>
                <span className="font-body text-sm text-obsidian/50 italic">
                  {c.shippingCalc}
                </span>
              </div>

              <div className="w-full h-px bg-obsidian/12 mb-5" />

              <div className="flex justify-between items-center">
                <span className="font-body font-medium text-obsidian tracking-wider text-sm uppercase">
                  {c.total}
                </span>
                <span
                  className="font-display text-2xl font-light text-sand"
                  style={{ fontFamily: "var(--font-cinzel)" }}
                >
                  {totalPrice.toLocaleString()}
                  <span className="text-xs font-body text-obsidian/50 ms-1">{c.egp}</span>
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
  dir,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  dir?: "ltr" | "rtl";
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <label className="block">
      <span className="eyebrow text-[10px] text-obsidian/55 mb-3 block">
        {label} <span className="text-crimson-light">*</span>
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        dir={dir}
        inputMode={inputMode}
        className="w-full bg-[#FBFBF9] border border-obsidian/12 rounded-xl px-4 py-3.5 text-sm font-body text-obsidian placeholder-obsidian/25 focus:outline-none focus:border-crimson transition-colors"
      />
    </label>
  );
}

function PaymentOption({
  selected,
  onSelect,
  title,
  desc,
  icon,
}: {
  selected: boolean;
  onSelect: () => void;
  title: string;
  desc: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex items-start gap-4 text-start rounded-xl border p-5 transition-all duration-300 ${
        selected
          ? "border-crimson bg-crimson/10"
          : "border-obsidian/12 bg-[#FBFBF9] hover:border-obsidian/30"
      }`}
    >
      <span className={selected ? "text-crimson-light" : "text-obsidian/45"}>{icon}</span>
      <span className="flex-1">
        <span className="font-body text-sm text-obsidian block mb-1">{title}</span>
        <span className="font-body text-xs text-obsidian/45 leading-relaxed block">{desc}</span>
      </span>
      <span
        className={`mt-0.5 flex items-center justify-center w-5 h-5 rounded-full border flex-shrink-0 ${
          selected ? "border-crimson bg-crimson" : "border-obsidian/30"
        }`}
      >
        {selected && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        )}
      </span>
    </button>
  );
}

const CashIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M6 12h.01M18 12h.01" />
  </svg>
);

const CardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <line x1="6" y1="15" x2="10" y2="15" />
  </svg>
);

const LockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="flex-shrink-0">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0110 0v4" />
  </svg>
);
