"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Emblem from "@/components/Emblem";
import { useLang } from "@/context/LanguageContext";
import { dict } from "./dict";
import { GridIcon, OrdersIcon, BottleIcon, GlobeIcon } from "./icons";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, dir } = useLang();
  const d = dict[lang];

  // The login page renders standalone, without the admin shell.
  if (pathname === "/dashboard/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/dashboard/login");
    router.refresh();
  };

  const NAV = [
    { href: "/dashboard", label: d.nav.dashboard, Icon: GridIcon },
    { href: "/dashboard/orders", label: d.nav.orders, Icon: OrdersIcon },
    { href: "/dashboard/catalogue", label: d.nav.catalogue, Icon: BottleIcon },
  ];

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-ivory" dir={dir}>
      {/* Sidebar */}
      <aside className="lg:w-64 lg:min-h-screen bg-ivory text-obsidian flex lg:flex-col lg:fixed lg:inset-y-0 lg:start-0 z-40">
        <div className="flex lg:flex-col w-full">
          {/* Brand */}
          <div className="flex items-center gap-3 px-6 py-7 border-b border-obsidian/10 shrink-0">
            <Emblem size={26} className="text-obsidian" />
            <div className="hidden sm:flex flex-col leading-none gap-2">
              <span
                role="img"
                aria-label="ORITH"
                className="text-obsidian"
                style={{
                  display: "inline-block",
                  width: 80,
                  height: 19,
                  backgroundColor: "currentColor",
                  WebkitMaskImage: "url('/logo-wordmark.png')",
                  maskImage: "url('/logo-wordmark.png')",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "left center",
                  maskPosition: "left center",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                }}
              />
              <span className="eyebrow text-[7px] text-obsidian/45">
                {d.administration}
              </span>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex lg:flex-col gap-1 px-3 py-4 lg:py-8 flex-1 overflow-x-auto">
            {NAV.map(({ href, label, Icon }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 eyebrow text-[10px] px-4 py-3 whitespace-nowrap border-s-2 rounded-e-xl transition-colors ${
                    active
                      ? "border-crimson-light text-obsidian bg-obsidian/[0.06]"
                      : "border-transparent text-obsidian/50 hover:text-obsidian hover:bg-obsidian/[0.03]"
                  }`}
                >
                  <Icon size={16} className="shrink-0" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer: language toggle + note */}
          <div className="px-3 lg:px-6 py-4 lg:py-6 lg:border-t border-obsidian/10 flex items-center lg:block">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="flex items-center gap-2 eyebrow text-[10px] text-obsidian/60 hover:text-obsidian border border-obsidian/20 hover:border-obsidian/40 rounded-full px-3 py-2 transition-colors w-full justify-center lg:mb-3"
            >
              <GlobeIcon size={14} className="shrink-0" />
              <span>{lang === "en" ? "العربية" : "English"}</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 eyebrow text-[10px] text-obsidian/60 hover:text-obsidian border border-obsidian/20 hover:border-obsidian/40 rounded-full px-3 py-2 transition-colors w-full justify-center lg:mb-5"
            >
              <span>{lang === "en" ? "Sign Out" : "تسجيل الخروج"}</span>
            </button>
            <p className="hidden lg:block eyebrow text-[8px] text-obsidian/35 leading-relaxed">
              ORITH
              <br />
              {d.staffOnly}
            </p>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 lg:ms-64 min-w-0">{children}</div>
    </div>
  );
}
