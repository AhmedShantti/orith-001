"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLang } from "@/context/LanguageContext";
import { products } from "@/data/products";
import { resolveScentTheme, type ScentTheme } from "@/data/scentThemes";
import type { Product } from "@/types";

/**
 * Animated, scent-themed hero.
 *
 * A single "featured" perfume drives the whole composition: its scent is
 * resolved to a theme (data/scentThemes.ts) that supplies the botanicals,
 * accent colors, particles and headline. Swap the featured product (or its
 * `scent`) and the flowers, colors and particles change automatically.
 *
 * Layers, back → front:
 *   1. ambient particle layer
 *   2. large soft-blurred headline glowing behind the bottle
 *   3. botanicals fanning out behind & beside the bottle
 *   4. the perfume bottle, centered and sharp
 *   5. a few botanicals/petals overlapping the front for depth
 *   6. supporting copy + the "Choose Your Fragrance" CTA
 */

// The hero's featured bottle. L'Amour Rouge is tagged `scent: "rouge"`.
const FEATURED_ID = "28";

// Big word that glows behind/through the bottle — the brand wordmark.
const BRAND = "ORITH";

const EASE = [0.22, 1, 0.36, 1] as const;

// --- Botanical placement grid -------------------------------------------
// Botanicals frame a centered bottle. left/top are the element's CENTER,
// as a % of the stage. `density: "core"` items survive the mobile
// reduction; "full" only show on larger screens.

type Placement = {
  id: string;
  /** Index into the theme's framing (non-petal) botanicals. Each slot maps to
   *  exactly one photo, so nothing repeats. Omit for petal placements. */
  asset?: number;
  petal?: boolean; // uses the theme's petal asset (drifting rose petals)
  layer: "back" | "front";
  density: "core" | "full";
  left: number; // % (center x)
  top: number; // % (center y)
  height: string; // css height
  rotate: number; // base deg
  flip?: boolean; // mirror horizontally for variety
  sway: number; // sway amplitude (deg)
  drift: number; // vertical float amplitude (px)
  dur: number; // sway/float loop seconds
  delay: number;
};

// Framing slots, one per photo (asset index → theme.botanicals framing order):
// 0 red rose · 1 white rose · 2 berries · 3 vanilla · 4 amber · 5 cotton candy · 6 case
// "Bottle rising from a bouquet": big roses flank the bottle's shoulders, the
// scent notes wrap the base as a bouquet, the case stands tall on the right.
// Sizes/positions tuned against a rendered preview at laptop proportions.
const LAYOUT: Placement[] = [
  // ----- roses flank the bottle's shoulders -----
  { id: "rose-l", asset: 0, layer: "back", density: "core", left: 31, top: 31, height: "38vh", rotate: -8, sway: 2.2, drift: 14, dur: 9.0, delay: 0.2 },
  { id: "rose-r", asset: 1, layer: "back", density: "core", left: 69, top: 30, height: "38vh", rotate: 8, flip: true, sway: 2.4, drift: 14, dur: 8.6, delay: 0.3 },
  // ----- the case stands tall on the right -----
  { id: "case", asset: 6, layer: "back", density: "full", left: 87, top: 67, height: "42vh", rotate: 3, sway: 1.8, drift: 12, dur: 9.6, delay: 0.9 },
  // ----- scent notes wrap the base as a bouquet (front, left → right) -----
  { id: "candy", asset: 5, layer: "front", density: "core", left: 20, top: 76, height: "23vh", rotate: -6, sway: 3.0, drift: 16, dur: 8.4, delay: 0.6 },
  { id: "amber", asset: 4, layer: "front", density: "full", left: 37, top: 89, height: "18vh", rotate: 4, sway: 3.2, drift: 14, dur: 7.8, delay: 0.5 },
  { id: "berries", asset: 2, layer: "front", density: "core", left: 13, top: 35, height: "19vh", rotate: 0, sway: 3.2, drift: 12, dur: 7.4, delay: 0.4 },
  { id: "vanilla", asset: 3, layer: "front", density: "full", left: 71, top: 88, height: "20vh", rotate: 6, flip: true, sway: 3.0, drift: 14, dur: 8.0, delay: 0.7 },
  // ----- drifting rose petals in front -----
  { id: "pet-a", petal: true, layer: "front", density: "core", left: 41, top: 56, height: "38px", rotate: -12, sway: 7, drift: 20, dur: 6.0, delay: 0.2 },
  { id: "pet-b", petal: true, layer: "front", density: "full", left: 60, top: 50, height: "30px", rotate: 16, sway: 7, drift: 22, dur: 6.6, delay: 0.8 },
  { id: "pet-c", petal: true, layer: "front", density: "full", left: 30, top: 70, height: "26px", rotate: 0, sway: 9, drift: 18, dur: 5.4, delay: 0.3 },
];

// Compact layout for narrow viewports (phones + tablets / small windows).
// Smaller photos and taller-friendly framing so nothing overlaps or clips on a
// narrow screen. Phone shows only `core`; wider portrait shows everything.
const PORTRAIT_LAYOUT: Placement[] = [
  // roses frame the top corners
  { id: "rose-l", asset: 0, layer: "back", density: "core", left: 24, top: 22, height: "20vh", rotate: -8, sway: 2.2, drift: 10, dur: 9.0, delay: 0.2 },
  { id: "rose-r", asset: 1, layer: "back", density: "core", left: 76, top: 20, height: "20vh", rotate: 8, flip: true, sway: 2.4, drift: 10, dur: 8.6, delay: 0.3 },
  // left cluster: berries (up) then cotton candy then amber
  { id: "berries", asset: 2, layer: "front", density: "core", left: 22, top: 45, height: "14vh", rotate: 0, sway: 3.0, drift: 10, dur: 7.4, delay: 0.4 },
  { id: "candy", asset: 5, layer: "front", density: "core", left: 18, top: 67, height: "15vh", rotate: -6, sway: 3.0, drift: 12, dur: 8.4, delay: 0.6 },
  { id: "amber", asset: 4, layer: "front", density: "full", left: 30, top: 87, height: "13vh", rotate: 4, sway: 3.2, drift: 10, dur: 7.8, delay: 0.5 },
  // right cluster: vanilla then the case
  { id: "vanilla", asset: 3, layer: "front", density: "full", left: 80, top: 60, height: "14vh", rotate: 6, flip: true, sway: 3.0, drift: 12, dur: 8.0, delay: 0.7 },
  { id: "case", asset: 6, layer: "back", density: "full", left: 85, top: 83, height: "24vh", rotate: 3, sway: 1.8, drift: 8, dur: 9.6, delay: 0.9 },
  // a couple of drifting petals
  { id: "pet-a", petal: true, layer: "front", density: "core", left: 50, top: 52, height: "28px", rotate: -12, sway: 7, drift: 18, dur: 6.0, delay: 0.2 },
  { id: "pet-b", petal: true, layer: "front", density: "full", left: 64, top: 42, height: "22px", rotate: 16, sway: 7, drift: 20, dur: 6.6, delay: 0.8 },
];

// Deterministic pseudo-random so particles render identically every time
// (no hydration drift, no Math.random in the render path).
const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Particle = {
  left: number;
  size: number;
  driftX: number;
  dur: number;
  delay: number;
  rotateTo: number;
};

function makeParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    left: rand(i + 1) * 100,
    size: 8 + rand(i + 2) * 14,
    driftX: (rand(i + 3) - 0.5) * 140,
    dur: 11 + rand(i + 4) * 9,
    delay: rand(i + 5) * 12,
    rotateTo: (rand(i + 6) - 0.5) * 320,
  }));
}

// --- Sub-components -------------------------------------------------------

function Botanical({
  p,
  asset,
  motionOn,
}: {
  p: Placement;
  asset: { src: string; alt: string };
  motionOn: boolean;
}) {
  // Bloom in from a smaller scale; centering is held via x/y -50% so the
  // entrance/scale don't fight the position transform.
  const variants: Variants = {
    hidden: { opacity: 0, scale: 0.6 },
    show: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: EASE } },
  };
  return (
    <motion.div
      variants={variants}
      className="absolute"
      style={{
        left: `${p.left}%`,
        top: `${p.top}%`,
        height: p.height,
        x: "-50%",
        y: "-50%",
        transformOrigin: "center",
      }}
    >
      <motion.div
        className="h-full"
        style={{ rotate: p.rotate, transformOrigin: "center" }}
        animate={
          motionOn
            ? {
                rotate: [p.rotate - p.sway, p.rotate + p.sway, p.rotate - p.sway],
                y: [-p.drift, p.drift, -p.drift],
              }
            : undefined
        }
        transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          loading="eager"
          decoding="async"
          className="h-full w-auto select-none"
          style={p.flip ? { transform: "scaleX(-1)" } : undefined}
        />
      </motion.div>
    </motion.div>
  );
}

function Particles({ theme, count }: { theme: ScentTheme; count: number }) {
  const particles = useMemo(() => makeParticles(count), [count]);
  const isPetal = theme.particle.type === "petal";
  const petalSrc = theme.botanicals.find((b) => b.role === "petal")?.src;

  return (
    <>
      {particles.map((pt, i) => (
        <motion.div
          key={i}
          className="absolute will-change-transform"
          style={{ left: `${pt.left}%`, bottom: "-6%", width: pt.size, height: pt.size }}
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{
            y: ["6vh", "-112vh"],
            x: [0, pt.driftX, 0],
            rotate: [0, pt.rotateTo],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{ duration: pt.dur, repeat: Infinity, ease: "linear", delay: pt.delay, times: [0, 0.1, 0.85, 1] }}
        >
          {isPetal && petalSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={petalSrc} alt="" aria-hidden="true" className="h-full w-full object-contain opacity-80" draggable={false} />
          ) : (
            <span
              className="block h-full w-full rounded-full"
              style={{
                background: `radial-gradient(circle, ${theme.particle.color} 0%, transparent 70%)`,
                boxShadow: `0 0 8px ${theme.particle.color}`,
              }}
            />
          )}
        </motion.div>
      ))}
    </>
  );
}

// --- Main ----------------------------------------------------------------

export default function ScentHero({ product }: { product?: Product }) {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [isPhone, setIsPhone] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  const featured = product ?? products.find((p) => p.id === FEATURED_ID) ?? products[0];
  const theme = useMemo(() => resolveScentTheme(featured), [featured]);

  useEffect(() => {
    setMounted(true);
    const mqPhone = window.matchMedia("(max-width: 640px)");
    // Width-based (not orientation) so it also fires when the window is resized.
    const mqCompact = window.matchMedia("(max-width: 1024px)");
    const update = () => {
      setIsPhone(mqPhone.matches);
      setIsPortrait(mqCompact.matches);
    };
    update();
    mqPhone.addEventListener("change", update);
    mqCompact.addEventListener("change", update);
    return () => {
      mqPhone.removeEventListener("change", update);
      mqCompact.removeEventListener("change", update);
    };
  }, []);

  const motionOn = mounted && !reduce;
  const name = lang === "ar" ? featured.nameAr : featured.nameEn;

  // Narrow viewports (≤1024px: phones + tablets) use the compact layout AND the
  // clean `core` subset, so side photos never clip off the edges. Only wide
  // desktops (>1024px) get the lush full layout. Particles thin out.
  const base = isPortrait ? PORTRAIT_LAYOUT : LAYOUT;
  const placements = useMemo(
    () => (isPortrait ? base.filter((p) => p.density === "core") : base),
    [isPortrait, base]
  );
  const particleCount = reduce ? 0 : isPhone ? 8 : isPortrait ? 14 : 26;

  // Resolve a placement to a concrete asset. Framing photos map 1:1 by index
  // (wrapping only for themes that have fewer photos than slots); petal
  // placements use the theme's petal asset.
  const framing = theme.botanicals.filter((b) => b.role !== "petal");
  const petalAsset = theme.botanicals.find((b) => b.role === "petal");
  const assetFor = (p: Placement) => {
    if (p.petal) return petalAsset;
    if (p.asset == null || framing.length === 0) return undefined;
    return framing[p.asset % framing.length];
  };

  const backStage: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const frontStage: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.7 } },
  };

  const back = placements.filter((p) => p.layer === "back");
  const front = placements.filter((p) => p.layer === "front");

  return (
    <section
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative flex min-h-screen flex-col overflow-hidden text-ivory"
      style={
        {
          "--accent": theme.accentColor,
          "--accent-soft": theme.accentSoft,
          "--glow": theme.glowColor,
          background: `radial-gradient(ellipse at 50% 36%, ${theme.fieldColor} 0%, transparent 58%), radial-gradient(ellipse at 50% 118%, rgba(0,0,0,0.6) 0%, transparent 60%), linear-gradient(180deg, #1E150D 0%, #140D08 55%, #0C0805 100%)`,
        } as React.CSSProperties
      }
    >
      {/* (1) Ambient particle layer */}
      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        {mounted && <Particles theme={theme} count={particleCount} />}
      </div>

      {/* top spacing (eyebrow removed) */}
      <div className="pt-24 sm:pt-28" />

      {/* ===== Stage ===== */}
      <div className="relative flex-1">
        {/* (2) Soft-blurred glowing headline behind the bottle (sits a little low) */}
        <div className="pointer-events-none absolute inset-0 z-[10] flex translate-y-[12%] items-center justify-center">
          {/* pulsing glow pool */}
          <motion.div
            className="absolute"
            style={{
              width: "60vw",
              height: "60vw",
              maxWidth: 760,
              maxHeight: 760,
              borderRadius: "9999px",
              background: `radial-gradient(circle, var(--glow) 0%, transparent 62%)`,
              filter: "blur(46px)",
            }}
            animate={motionOn ? { opacity: [0.45, 0.8, 0.45], scale: [1, 1.06, 1] } : { opacity: 0.6 }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Brand name in the logo's own letterforms (masked wordmark),
              keeping the same accent color + crimson glow + soft blur. */}
          <motion.div
            initial={reduce ? false : { opacity: 0, filter: "blur(30px) drop-shadow(0 0 60px var(--glow))", scale: 1.05 }}
            animate={{ opacity: 0.92, filter: "blur(6px) drop-shadow(0 0 60px var(--glow))", scale: 1 }}
            transition={{ duration: 1.5, ease: EASE, delay: 0.15 }}
            className="select-none"
            role="img"
            aria-label={BRAND}
            style={{
              width: "clamp(300px, 74vw, 920px)",
              aspectRatio: "1350 / 335",
              background: "var(--accent-soft)",
              WebkitMaskImage: "url('/logo-wordmark-hd.png')",
              maskImage: "url('/logo-wordmark-hd.png')",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
        </div>

        {/* halo directly behind the bottle */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 z-[15]"
          style={{
            width: "min(560px, 90vw)",
            height: "60%",
            x: "-50%",
            y: "-50%",
            background: `radial-gradient(circle at 50% 50%, var(--glow) 0%, transparent 62%)`,
            filter: "blur(40px)",
          }}
          animate={motionOn ? { opacity: [0.6, 0.95, 0.6], scale: [1, 1.05, 1] } : { opacity: 0.7 }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* (3) Botanicals behind the bottle */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-[20]"
          variants={backStage}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          {back.map((p) => {
            const a = assetFor(p);
            return a ? <Botanical key={p.id} p={p} asset={a} motionOn={motionOn} /> : null;
          })}
        </motion.div>

        {/* (4) Perfume bottle — centered (middle), sharp */}
        <motion.div
          className="absolute left-1/2 top-1/2 z-[30] h-[54vh] w-[min(330px,68vw)] will-change-transform sm:h-[58vh] lg:h-[62vh]"
          style={{ x: "-50%", y: "-50%" }}
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
        >
          <motion.div
            className="relative h-full w-full"
            initial={reduce ? false : { y: 40 }}
            animate={motionOn ? { y: [0, -16, 0] } : { y: 0 }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src={featured.image}
              alt={name}
              fill
              priority
              sizes="(max-width: 640px) 72vw, 360px"
              className="object-contain drop-shadow-[0_40px_70px_rgba(0,0,0,0.6)]"
            />
          </motion.div>
        </motion.div>

        {/* (5) Botanicals overlapping the front of the bottle */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-[40]"
          variants={frontStage}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          {front.map((p) => {
            const a = assetFor(p);
            return a ? <Botanical key={p.id} p={p} asset={a} motionOn={motionOn} /> : null;
          })}
        </motion.div>
      </div>

      {/* (6) Supporting copy + CTA */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.8 }}
        className="relative z-[50] flex flex-col items-center px-6 pb-3 text-center sm:pb-4"
      >
        <p className="product-name mt-2 text-2xl text-ivory sm:text-3xl" lang={lang}>
          {name}
        </p>
        <p className="eyebrow mt-3 text-ivory/45">
          {lang === "ar"
            ? `إكستريه دو بارفان · ${theme.label.ar}`
            : `Extrait de Parfum · ${theme.label.en}`}
        </p>
        <Link
          href="/products"
          className="btn-pill mt-5"
          style={{ background: "var(--accent)", borderColor: "var(--accent)" }}
        >
          {lang === "ar" ? "اختر عطرك" : "Choose Your Fragrance"}
        </Link>
      </motion.div>

      {/* top + bottom vignette to seat the composition */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[45] h-24 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-black/70 to-transparent" />
    </section>
  );
}
