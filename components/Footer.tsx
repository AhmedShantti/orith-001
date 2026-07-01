"use client";
import React from "react";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import Emblem from "./Emblem";

const WHATSAPP = "+201068327193";
const PHONE = "+20 106 832 7193";
const EMAIL = "Orithbrand@gmail.com";
const INSTAGRAM = "https://www.instagram.com/orith.eygpt?utm_source=qr";
const FACEBOOK = "https://www.facebook.com/share/1atdvf3hpf/?mibextid=wwXIfr";
const TIKTOK = "https://www.tiktok.com/@orith.eygpt?_r=1&_t=ZS-97E7b9ufS7Q";

const SOCIALS = [
  { href: FACEBOOK, label: "FACEBOOK" },
  { href: INSTAGRAM, label: "INSTAGRAM" },
  { href: TIKTOK, label: "TIKTOK" },
  { href: `https://wa.me/${WHATSAPP.replace("+", "")}`, label: "WHATSAPP" },
];

export default function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="bg-noir-flat text-ivory relative overflow-hidden">
      {/* Giant glowing wordmark (ZORVYN signature) */}
      <div className="relative pt-10 pb-14 flex flex-col items-center text-center px-6">
        <h2
          className="glow-wordmark text-[22vw] sm:text-[18vw] lg:text-[15rem] leading-none"
          aria-hidden
        >
          ORITH
        </h2>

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
              className="eyebrow text-[10px] text-ivory/60 hover:text-ivory transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      {/* Columns */}
      <div className="border-t border-ivory/10">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <span className="flex items-center gap-3 mb-6">
              <Emblem size={26} className="text-crimson-light" />
              <span className="display text-xl tracking-[0.28em] text-ivory" style={{ fontWeight: 600 }}>ORITH</span>
            </span>
            <p className="accent-serif text-ivory/55 text-lg leading-relaxed max-w-xs">
              {t.footer.tagline}.
            </p>
          </div>

          <div>
            <h4 className="eyebrow text-ivory/40 mb-7">{t.footer.quickLinks}</h4>
            <ul className="flex flex-col gap-4">
              {[
                { href: "/", label: t.nav.home },
                { href: "/products", label: t.nav.products },
                { href: "/offers", label: t.nav.offers },
                { href: "/cart", label: t.nav.cart },
                { href: "/contact", label: t.nav.contact },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-body text-sm text-ivory/55 hover:text-crimson-light tracking-wide transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-ivory/40 mb-7">{t.contact.title}</h4>
            <ul className="flex flex-col gap-4 font-body text-sm text-ivory/55">
              <li><a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:text-crimson-light transition-colors">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-crimson-light transition-colors">{EMAIL}</a></li>
              <li>{t.contact.addressValue}</li>
              <li className="text-crimson-light/80">{lang === "ar" ? "متاح ٢٤/٧" : "Available 24/7"}</li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-ivory/40 mb-7">{t.footer.newsletter}</h4>
            <p className="font-body text-sm text-ivory/40 mb-5 leading-relaxed">
              Subscribe for private launches and the house journal.
            </p>
            <div className="flex border-b border-ivory/25 focus-within:border-crimson-light transition-colors">
              <input
                type="email"
                placeholder={t.footer.newsletterPlaceholder}
                className="flex-1 bg-transparent text-sm font-body text-ivory/80 py-3 placeholder-ivory/25 focus:outline-none"
              />
              <button className="eyebrow text-[10px] text-crimson-light hover:text-ivory transition-colors px-2" aria-label={t.footer.subscribe}>
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ivory/10">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-[11px] text-ivory/35 tracking-wider">
            © {new Date().getFullYear()} ORITH. {t.footer.rights}
          </p>
          <p className="eyebrow text-[9px] text-ivory/30">Timeless by Design, Defined by Essence</p>
        </div>
      </div>
    </footer>
  );
}
