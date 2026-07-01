"use client";
import React from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import Image from "next/image";

const WHATSAPP = "+201068327193";
const PHONE = "+20 106 832 7193";
const EMAIL = "Orithbrand@gmail.com";
const INSTAGRAM = "https://www.instagram.com/orith.eygpt?utm_source=qr";
const FACEBOOK = "https://www.facebook.com/share/1atdvf3hpf/?mibextid=wwXIfr";
const TIKTOK = "https://www.tiktok.com/@orith.eygpt?_r=1&_t=ZS-97E7b9ufS7Q";

function FacebookIcon() {
  return (<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>);
}
function InstagramIcon() {
  return (<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 011.153 1.772c.247.637.415 1.363.465 2.428.048 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772 4.915 4.915 0 01-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.048-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.153 4.904 4.904 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm6.5-.25a1.25 1.25 0 10-2.5 0 1.25 1.25 0 002.5 0zM12 9a3 3 0 110 6 3 3 0 010-6z"/></svg>);
}
function TikTokIcon() {
  return (<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M16.6 5.82a4.28 4.28 0 01-1.01-2.82h-3.09v12.4a2.59 2.59 0 01-2.59 2.5 2.59 2.59 0 01-2.59-2.59 2.59 2.59 0 013.39-2.46V9.66a5.66 5.66 0 00-.8-.06A5.66 5.66 0 004.26 15.3 5.66 5.66 0 009.92 21a5.66 5.66 0 005.66-5.66V9.01a7.35 7.35 0 004.3 1.38V7.3a4.28 4.28 0 01-3.28-1.48z"/></svg>);
}
function WhatsAppIcon() {
  return (<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17.6 6.32A7.85 7.85 0 0012.05 4a7.94 7.94 0 00-6.9 11.9L4 20l4.2-1.1a7.9 7.9 0 003.8.97h.003A7.94 7.94 0 0020 12.06a7.9 7.9 0 00-2.4-5.74zM12.05 18.5a6.6 6.6 0 01-3.36-.92l-.24-.14-2.5.65.67-2.43-.16-.25a6.59 6.59 0 01-1.01-3.5A6.57 6.57 0 0112.05 5.3a6.53 6.53 0 014.65 1.93 6.53 6.53 0 011.92 4.65 6.57 6.57 0 01-6.57 6.62zm3.6-4.93c-.2-.1-1.17-.58-1.35-.64-.18-.07-.31-.1-.44.1-.13.2-.5.64-.62.77-.11.13-.23.15-.43.05a5.4 5.4 0 01-1.59-.98 6 6 0 01-1.1-1.37c-.11-.2-.01-.3.09-.4.09-.09.2-.23.3-.35.1-.12.13-.2.2-.34.06-.13.03-.25-.02-.35-.05-.1-.44-1.07-.6-1.46-.16-.38-.32-.33-.44-.34l-.37-.01a.72.72 0 00-.52.24c-.18.2-.68.67-.68 1.63s.7 1.89.8 2.02c.1.13 1.38 2.1 3.34 2.95.47.2.83.32 1.11.41.47.15.9.13 1.23.08.38-.06 1.17-.48 1.33-.94.16-.46.16-.85.11-.94-.05-.08-.18-.13-.38-.23z"/></svg>);
}

const SOCIALS = [
  { href: FACEBOOK, label: "Facebook", Icon: FacebookIcon },
  { href: INSTAGRAM, label: "Instagram", Icon: InstagramIcon },
  { href: TIKTOK, label: "TikTok", Icon: TikTokIcon },
  { href: `https://wa.me/${WHATSAPP.replace("+", "")}`, label: "WhatsApp", Icon: WhatsAppIcon },
];

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="bg-noir-flat text-obsidian relative overflow-hidden">
      {/* ORITH lockup — high-res logo art with EST · 1995 */}
      <div className="relative pt-12 pb-16 flex flex-col items-center text-center px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-wordmark-hd.png"
          alt="ORITH — EST 1995"
          className="brand-logo w-[64vw] sm:w-[52vw] lg:w-[40rem] max-w-full h-auto"
        />

        {/* Follow us row */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 mt-8">
          <span className="eyebrow text-crimson-light flex items-center gap-3">
            {t.contact.followUs}
            <span className="w-8 h-px bg-crimson-light/50" />
          </span>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="w-10 h-10 rounded-full border border-obsidian/20 flex items-center justify-center text-obsidian/70 hover:text-ivory hover:bg-crimson hover:border-crimson transition-all duration-300"
            >
              <s.Icon />
            </a>
          ))}
        </div>
      </div>

      {/* Columns */}
      <div className="border-t border-obsidian/10">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <span className="flex items-center gap-3 mb-6">
              <Image src="/logo-mark.png" alt="ORITH emblem" width={28} height={29} className="brand-logo h-7 w-auto" />
              <Image src="/logo-wordmark.png" alt="ORITH" width={270} height={67} className="brand-logo h-6 w-auto" />
            </span>
            <p className="accent-serif text-obsidian/55 text-lg leading-relaxed max-w-xs">
              {t.footer.tagline}.
            </p>
          </div>

          <div>
            <h4 className="eyebrow text-obsidian/40 mb-7">{t.footer.quickLinks}</h4>
            <ul className="flex flex-col gap-4">
              {[
                { href: "/", label: t.nav.home },
                { href: "/products", label: t.nav.products },
                { href: "/offers", label: t.nav.offers },
                { href: "/cart", label: t.nav.cart },
                { href: "/contact", label: t.nav.contact },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-body text-sm text-obsidian/55 hover:text-crimson-light tracking-wide transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-obsidian/40 mb-7">{t.contact.title}</h4>
            <ul className="flex flex-col gap-4 font-body text-sm text-obsidian/55">
              <li><a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:text-crimson-light transition-colors">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-crimson-light transition-colors">{EMAIL}</a></li>
              <li>{t.contact.addressValue}</li>
              <li className="text-crimson-light/80">{lang === "ar" ? "متاح ٢٤/٧" : "Available 24/7"}</li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-obsidian/40 mb-7">{t.footer.newsletter}</h4>
            <p className="font-body text-sm text-obsidian/40 mb-5 leading-relaxed">
              Subscribe for private launches and the house journal.
            </p>
            <div className="flex border-b border-obsidian/25 focus-within:border-crimson-light transition-colors">
              <input
                type="email"
                placeholder={t.footer.newsletterPlaceholder}
                className="flex-1 bg-transparent text-sm font-body text-obsidian/80 py-3 placeholder-obsidian/25 focus:outline-none"
              />
              <button className="eyebrow text-[10px] text-crimson-light hover:text-obsidian transition-colors px-2" aria-label={t.footer.subscribe}>
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-obsidian/10">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-[11px] text-obsidian/35 tracking-wider">
            © {new Date().getFullYear()} ORITH. {t.footer.rights}
          </p>
          <p className="eyebrow text-[9px] text-obsidian/30">Timeless by Design, Defined by Essence</p>
        </div>
      </div>
    </footer>
  );
}
