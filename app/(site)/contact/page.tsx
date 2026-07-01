"use client";
import React, { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import Emblem from "@/components/Emblem";

const PHONE = "+20 106 832 7193";
const EMAIL = "Orithbrand@gmail.com";
const INSTAGRAM = "https://www.instagram.com/orith.eygpt?utm_source=qr";
const FACEBOOK = "https://www.facebook.com/share/1atdvf3hpf/?mibextid=wwXIfr";
const TIKTOK = "https://www.tiktok.com/@orith.eygpt?_r=1&_t=ZS-97E7b9ufS7Q";

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);
const TikTokIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" />
  </svg>
);

export default function ContactPage() {
  const { t, lang, dir } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const isAr = lang === "ar";

  const copy = {
    reach: isAr ? "تواصل مع أوريث" : "Reach the Maison",
    intro: isAr
      ? "سواء كانت توصية شخصية، طلب خاص، أو مجرد سؤال — فريق أوريث متاح على مدار الساعة للرد عليك."
      : "Whether it's a personal recommendation, a bespoke request, or simply a question — the ORITH team is here for you, around the clock.",
    follow: isAr ? "تابعنا" : "Follow",
    formTitle: isAr ? "أرسل لنا رسالة" : "Send a Message",
    name: isAr ? "الاسم" : "Name",
    email: isAr ? "البريد الإلكتروني" : "Email",
    message: isAr ? "رسالتك" : "Your Message",
    send: isAr ? "إرسال" : "Send Message",
    thanks: isAr ? "شكراً لتواصلك" : "Thank You",
    thanksDesc: isAr
      ? "تم استلام رسالتك. سيتواصل معك فريقنا قريباً."
      : "Your message has been received. Our team will be in touch shortly.",
    available: isAr ? "متاح ٢٤/٧" : "Available 24/7",
  };

  const channels = [
    { label: t.contact.phone, value: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}`, ltr: true },
    { label: t.contact.email, value: EMAIL, href: `mailto:${EMAIL}`, ltr: true },
    {
      label: copy.available,
      value: isAr ? "في خدمتك دائماً" : "We're always at your service",
      href: null as string | null,
      ltr: false,
    },
  ];

  const socials = [
    { name: "Instagram", handle: "@orith.eygpt", href: INSTAGRAM, Icon: InstagramIcon },
    { name: "Facebook", handle: "ORITH", href: FACEBOOK, Icon: FacebookIcon },
    { name: "TikTok", handle: "@orith.eygpt", href: TIKTOK, Icon: TikTokIcon },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="page-transition pt-32 pb-28 min-h-screen bg-noir" dir={dir}>
      {/* Header */}
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 mb-20">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.svg" alt="ORITH" className="brand-logo h-11 w-auto" />
          </div>
          <p className="eyebrow text-crimson-light mb-5">Contact</p>
          <h1 className="display text-5xl sm:text-6xl lg:text-7xl text-obsidian" style={{ fontWeight: 700 }}>
            {t.contact.title}
          </h1>
          <p className="accent-serif text-obsidian/55 text-xl mt-5 max-w-xl mx-auto leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-x-20 gap-y-16 items-start">
          {/* Left: info */}
          <div>
            <h2 className="display text-3xl sm:text-4xl text-obsidian mb-6" style={{ fontWeight: 500 }}>
              {copy.reach}
            </h2>
            <p className="accent-serif text-obsidian/55 text-lg leading-relaxed mb-12 max-w-md">
              {copy.intro}
            </p>

            {/* Channels — editorial hairline rows */}
            <div className="border-t border-obsidian/12">
              {channels.map((c) => {
                const inner = (
                  <>
                    <span className="eyebrow text-[10px] text-obsidian/40 group-hover:text-crimson-light transition-colors">
                      {c.label}
                    </span>
                    <span
                      className="font-body text-sm sm:text-base text-obsidian/85 tracking-wide text-end"
                      dir={c.ltr ? "ltr" : undefined}
                      style={c.ltr ? { unicodeBidi: "isolate" } : undefined}
                    >
                      {c.value}
                    </span>
                  </>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    className="group flex items-center justify-between gap-6 py-6 border-b border-obsidian/12 hover:px-3 transition-all duration-300"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={c.label}
                    className="group flex items-center justify-between gap-6 py-6 border-b border-obsidian/12"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>

            {/* Socials */}
            <h3 className="eyebrow text-[10px] text-obsidian/40 mt-12 mb-5">{copy.follow}</h3>
            <div className="flex flex-wrap gap-3">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="group w-12 h-12 flex items-center justify-center border border-obsidian/15 rounded-full text-obsidian/70 hover:text-ivory hover:border-crimson hover:bg-crimson transition-all duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Right: message form */}
          <div className="bg-[#FBFBF9] border border-obsidian/12 rounded-2xl p-8 sm:p-10 relative overflow-hidden">
            {sent ? (
              <div className="text-center py-16">
                <div className="flex justify-center mb-7">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo-mark.svg" alt="ORITH" className="brand-logo h-12 w-auto" />
                </div>
                <h3 className="display text-3xl text-obsidian mb-4" style={{ fontWeight: 500 }}>
                  {copy.thanks}
                </h3>
                <p className="accent-serif text-obsidian/55 text-lg leading-relaxed max-w-xs mx-auto">
                  {copy.thanksDesc}
                </p>
              </div>
            ) : (
              <>
                <h3 className="display text-2xl text-obsidian mb-8" style={{ fontWeight: 500 }}>
                  {copy.formTitle}
                </h3>
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <label className="block">
                    <span className="eyebrow text-[10px] text-obsidian/50 mb-3 block">{copy.name}</span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/15 focus:border-crimson-light py-3 text-sm font-body text-obsidian placeholder-obsidian/25 focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-[10px] text-obsidian/50 mb-3 block">{copy.email}</span>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/15 focus:border-crimson-light py-3 text-sm font-body text-obsidian placeholder-obsidian/25 focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-[10px] text-obsidian/50 mb-3 block">{copy.message}</span>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/15 focus:border-crimson-light py-3 text-sm font-body text-obsidian placeholder-obsidian/25 focus:outline-none transition-colors resize-none"
                    />
                  </label>
                  <button type="submit" className="btn-pill w-full mt-2 flex justify-center text-center">
                    {copy.send}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
