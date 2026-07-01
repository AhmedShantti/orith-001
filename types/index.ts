/** A single fragrance note illustrated by a real ingredient photo. */
export interface NoteImage {
  src: string;
  labelEn: string;
  labelAr: string;
}

export interface Product {
  id: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  price: number;
  originalPrice?: number;
  image: string;
  sizes: string[];
  category: string;
  /** Optional scent family that drives the animated hero's visual theme.
   *  One of the keys in data/scentThemes.ts. Falls back to `category` mapping. */
  scent?: import("@/data/scentThemes").ScentKey;
  badge?: "bestseller" | "new" | "limited" | "offer";
  notes?: {
    top: string[];
    heart: string[];
    base: string[];
  };
  /** Ingredient photos illustrating the fragrance notes (see data/productNotes.ts). */
  noteImages?: NoteImage[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface Offer {
  id: string;
  product: Product;
  discountPercent: number;
  badgeType: "percent" | "limited" | "special";
  endsAt?: string;
}
