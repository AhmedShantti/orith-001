import { Product } from "@/types";

/**
 * Scent → visual theme map for the animated hero.
 *
 * The hero reads the featured product's scent and pulls the matching theme,
 * so swapping the featured perfume automatically changes the botanicals,
 * colors and particles. Adding a new scent is just a new entry in
 * `scentThemes` below (plus its botanical assets in /public/botanicals).
 *
 * Lavender is implemented end-to-end as the proof of concept. The other
 * scents are structured as data and currently reuse the lavender assets as
 * placeholders — drop in their own SVGs and they light up automatically.
 */

export type ScentKey = "lavender" | "rose" | "wood" | "amber" | "musk" | "citrus" | "rouge";

/** How a particle drifts across the section. */
export type ParticleKind = "petal" | "dust" | "leaf";

/**
 * Layout role of a botanical asset. The hero's placement grid references
 * roles (not specific files), so any scent's assets slot into the same
 * back-to-front composition:
 *  - `tall`   → full sprigs/stems that fan out behind & beside the bottle
 *  - `accent` → shorter leaves/sprigs that fill the mid layer
 *  - `petal`  → small petals used for front-of-bottle depth + drifting particles
 */
export type BotanicalRole = "tall" | "accent" | "petal";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface BotanicalAsset {
  src: string;
  role: BotanicalRole;
  /** Descriptive alt — decorative, but kept for a11y completeness. */
  alt: string;
}

export interface ScentTheme {
  key: ScentKey;
  /** Human label for the scent family. */
  label: LocalizedText;
  /** Big, soft-blurred word that glows behind/through the bottle. */
  headline: LocalizedText;
  /** Primary accent (botanical glow, CTA highlight). */
  accentColor: string;
  /** Lighter accent used for soft gradients/petal tints. */
  accentSoft: string;
  /** rgba glow used for the headline + halo behind the bottle. */
  glowColor: string;
  /** Radial field tint layered over the deep warm-brown background. */
  fieldColor: string;
  /** Botanical assets that frame the bottle. Order is not significant. */
  botanicals: BotanicalAsset[];
  /** Ambient particle styling. */
  particle: { type: ParticleKind; color: string };
}

// --- Lavender: full proof-of-concept -------------------------------------

const LAVENDER: ScentTheme = {
  key: "lavender",
  label: { en: "Lavender", ar: "خزامى" },
  headline: { en: "Lavande", ar: "خزامى" },
  accentColor: "#B79271",
  accentSoft: "#D8C3AC",
  glowColor: "rgba(183, 146, 113, 0.50)",
  fieldColor: "rgba(154, 122, 92, 0.28)",
  botanicals: [
    { src: "/botanicals/lavender-sprig.svg", role: "tall", alt: "Lavender sprig" },
    { src: "/botanicals/lavender-sprig-soft.svg", role: "tall", alt: "Soft lavender sprig" },
    { src: "/botanicals/lavender-leaf.svg", role: "accent", alt: "Lavender leaf" },
    { src: "/botanicals/lavender-petal.svg", role: "petal", alt: "Lavender petal" },
  ],
  particle: { type: "petal", color: "#D8C3AC" },
};

// --- Stubs: structured as data, drop in their own assets later -----------
// Each reuses the lavender SVGs as placeholders so it never 404s if featured.
// Replace `src`s with scent-specific botanicals to finish them.

const ROSE: ScentTheme = {
  key: "rose",
  label: { en: "Rose", ar: "ورد" },
  headline: { en: "Rosé", ar: "ورد" },
  accentColor: "#9A2531",
  accentSoft: "#C88F94",
  glowColor: "rgba(154, 37, 49, 0.52)",
  fieldColor: "rgba(113, 14, 23, 0.28)",
  botanicals: [
    { src: "/botanicals/lavender-sprig.svg", role: "tall", alt: "Rose stem" }, // TODO: rose assets
    { src: "/botanicals/lavender-leaf.svg", role: "accent", alt: "Rose leaf" },
    { src: "/botanicals/lavender-petal.svg", role: "petal", alt: "Rose petal" },
  ],
  particle: { type: "petal", color: "#C88F94" },
};

const WOOD: ScentTheme = {
  key: "wood",
  label: { en: "Wood", ar: "خشب" },
  headline: { en: "Boisé", ar: "خشب" },
  // Tuned to the Asturi Wood bottle: amber/honey glass (#834f09), gold frame,
  // wood-brown cap, champagne label.
  accentColor: "#9A7A5C",
  accentSoft: "#C9A886",
  glowColor: "rgba(154, 122, 92, 0.50)",
  fieldColor: "rgba(120, 95, 70, 0.30)",
  botanicals: [
    { src: "/botanicals/wood-sandalwood.png", role: "tall", alt: "Sandalwood with resin" },
    { src: "/botanicals/wood-oud.png", role: "accent", alt: "Oud wood" },
    { src: "/botanicals/wood-leaf.svg", role: "petal", alt: "Drifting leaf" },
  ],
  particle: { type: "dust", color: "#C9A886" },
};

const AMBER: ScentTheme = {
  key: "amber",
  label: { en: "Amber", ar: "عنبر" },
  headline: { en: "Ambré", ar: "عنبر" },
  accentColor: "#B79271",
  accentSoft: "#D8C3AC",
  glowColor: "rgba(183, 146, 113, 0.52)",
  fieldColor: "rgba(154, 122, 92, 0.30)",
  botanicals: [
    { src: "/botanicals/lavender-leaf.svg", role: "tall", alt: "Amber botanical" }, // TODO
    { src: "/botanicals/lavender-petal.svg", role: "petal", alt: "Amber mote" },
  ],
  particle: { type: "dust", color: "#D8C3AC" },
};

const MUSK: ScentTheme = {
  key: "musk",
  label: { en: "Musk", ar: "مسك" },
  headline: { en: "Musc", ar: "مسك" },
  accentColor: "#B79271",
  accentSoft: "#D9C4AD",
  glowColor: "rgba(183,146,113, 0.50)",
  fieldColor: "rgba(160, 130, 100, 0.30)",
  botanicals: [
    { src: "/botanicals/lavender-sprig-soft.svg", role: "tall", alt: "Soft botanical" }, // TODO
    { src: "/botanicals/lavender-petal.svg", role: "petal", alt: "Powder mote" },
  ],
  particle: { type: "dust", color: "#D9C4AD" },
};

const CITRUS: ScentTheme = {
  key: "citrus",
  label: { en: "Citrus", ar: "حمضيات" },
  headline: { en: "Agrume", ar: "حمضيات" },
  accentColor: "#C9A886",
  accentSoft: "#E4D5C0",
  glowColor: "rgba(183, 146, 113, 0.45)",
  fieldColor: "rgba(154, 122, 92, 0.26)",
  botanicals: [
    { src: "/botanicals/lavender-leaf.svg", role: "tall", alt: "Citrus leaf" }, // TODO
    { src: "/botanicals/lavender-petal.svg", role: "petal", alt: "Citrus petal" },
  ],
  particle: { type: "leaf", color: "#E4D5C0" },
};

// --- Rouge: L'Amour Rouge, end-to-end with real scent-note photos ---------
// Red rose + red berries + vanilla + amber, in a crimson/gold "rouge" world.

const ROUGE: ScentTheme = {
  key: "rouge",
  label: { en: "Rouge", ar: "روج" },
  headline: { en: "Rouge", ar: "روج" },
  accentColor: "#9A2531",
  accentSoft: "#B79271",
  glowColor: "rgba(154, 37, 49, 0.52)",
  fieldColor: "rgba(113, 14, 23, 0.30)",
  // Framing order (non-petal) maps 1:1 to the hero's placement slots, so every
  // photo appears exactly once. Petal is used for the drifting particles.
  botanicals: [
    { src: "/botanicals/rouge-rose.png", role: "tall", alt: "Red rose" },
    { src: "/botanicals/rouge-rose-white.png", role: "tall", alt: "White rose" },
    { src: "/botanicals/rouge-berries.png", role: "accent", alt: "Red berries" },
    { src: "/botanicals/rouge-vanilla.png", role: "accent", alt: "Vanilla" },
    { src: "/botanicals/rouge-amber.png", role: "accent", alt: "Amber resin" },
    { src: "/botanicals/rouge-cottoncandy.png", role: "accent", alt: "Cotton candy" },
    { src: "/botanicals/rouge-box.png", role: "accent", alt: "L'Amour Rouge case" },
    { src: "/botanicals/rouge-petal.svg", role: "petal", alt: "Rose petal" },
  ],
  particle: { type: "petal", color: "#9A2531" },
};

export const scentThemes: Record<ScentKey, ScentTheme> = {
  lavender: LAVENDER,
  rose: ROSE,
  wood: WOOD,
  amber: AMBER,
  musk: MUSK,
  citrus: CITRUS,
  rouge: ROUGE,
};

/**
 * Fallback mapping from the existing product `category` taxonomy to a scent
 * theme, used when a product has no explicit `scent` set.
 */
export const categoryToScent: Record<string, ScentKey> = {
  floral: "rose",
  woody: "wood",
  oriental: "amber",
  fresh: "citrus",
  powdery: "musk",
};

/** Resolve the active scent theme for a product (explicit scent → category → lavender). */
export function resolveScentTheme(product: Pick<Product, "category" | "scent">): ScentTheme {
  const key = product.scent ?? categoryToScent[product.category] ?? "lavender";
  return scentThemes[key] ?? LAVENDER;
}
