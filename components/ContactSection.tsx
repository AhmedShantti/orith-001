"use client";
import React from "react";
import { useLang } from "@/context/LanguageContext";
import Emblem from "./Emblem";
import Reveal from "./Reveal";

const WHATSAPP = "+201068327193";
const PHONE = "+20 106 832 7193";
const EMAIL = "Orithbrand@gmail.com";
const INSTAGRAM = "https://www.instagram.com/orith.eygpt?utm_source=qr";
const FACEBOOK = "https://www.facebook.com/share/1atdvf3hpf/?mibextid=wwXIfr";
const TIKTOK = "https://www.tiktok.com/@orith.eygpt?_r=1&_t=ZS-97E7b9ufS7Q";

export default function ContactSection() {
  const { t } = useLang();

  const rows = [
    { label: t.contact.phone, value: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}`, ltr: true },
    { label: t.contact.whatsapp, value: WHATSAPP, href: `https://wa.me/${WHATSAPP.replace("+", "")}`, ltr: true },
    { label: t.contact.email, value: EMAIL, href: `mailto:${EMAIL}`, ltr: true },
    { label: t.contact.instagram, value: "@orith.eygpt", href: INSTAGRAM, ltr: true },
    { label: t.contact.facebook, value: "ORITH", href: FACEBOOK, ltr: true },
    { label: t.contact.tiktok, value: "@orith.eygpt", href: TIKTOK, ltr: true },
    { label: t.contact.address, value: t.contact.addressValue, href: "#", ltr: false },
    { label: t.contact.hours, value: t.contact.hoursValue, href: "#", ltr: false },
  ];

  return (
    <section className="py-28 sm:py-36 bg-ivory">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <Reveal className="flex justify-center mb-7"><Emblem size={32} className="text-crimson" /></Reveal>
          <Reveal><p className="eyebrow text-crimson mb-5">{t.contact.title}</p></Reveal>
          <Reveal delay={1}>
            <h2 className="display text-4xl sm:text-5xl lg:text-6xl text-obsidian" style={{ fontWeight: 500 }}>
              {t.contact.subtitle}
            </h2>
          </Reveal>
        </div>

        <Reveal delay={1} className="border-t border-obsidian/12">
          {rows.map((r) => (
            <a
              key={r.label}
              href={r.href}
              target={r.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 py-6 border-b border-obsidian/12 hover:px-4 transition-all duration-300"
            >
              <span className="eyebrow text-obsidian/40 group-hover:text-crimson transition-colors">{r.label}</span>
              <span
                className="font-body text-sm sm:text-base text-obsidian/80 tracking-wide text-right"
                dir={r.ltr ? "ltr" : undefined}
                style={r.ltr ? { unicodeBidi: "isolate" } : undefined}
              >
                {r.value}
              </span>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
