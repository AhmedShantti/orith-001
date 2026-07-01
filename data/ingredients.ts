import type { Product } from "@/types";
import { productNotes } from "@/data/productNotes";

/**
 * Ingredient → photo map. Clean (watermark-free) photos live in
 * /public/botanicals. Each perfume's EXACT ingredient list comes from the
 * brand's scent sheet (see PRODUCT_INGREDIENTS, keyed by product id).
 *
 * Ingredients we have a real photo for show that photo; the rest render as an
 * elegant labelled token (brand emblem) so the exact ingredient is still named.
 */
export interface Ingredient {
  key: string;
  src?: string; // omitted → rendered as a labelled token
  labelEn: string;
  labelAr: string;
}

const ROSE = "/botanicals/rouge-rose.png";
const WHITE_FLORAL = "/botanicals/rouge-rose-white.png";
const VANILLA = "/botanicals/rouge-vanilla.png";
const AMBER = "/botanicals/rouge-amber.png";
const BERRIES = "/botanicals/rouge-berries.png";
const MUSK = "/botanicals/rouge-cottoncandy.png";
const OUD = "/botanicals/wood-oud.png";
const SANDAL = "/botanicals/wood-sandalwood.png";
const WOODS = "/botanicals/wood-branch.svg";
const GREEN = "/botanicals/wood-leaf.svg";
const LAVENDER = "/botanicals/lavender-sprig.svg";

export const INGREDIENTS: Record<string, Ingredient> = {
  // Florals (white-floral photo)
  rose: { key: "rose", src: ROSE, labelEn: "Rose", labelAr: "ورد" },
  jasmine: { key: "jasmine", src: WHITE_FLORAL, labelEn: "Jasmine", labelAr: "ياسمين" },
  softflorals: { key: "softflorals", src: WHITE_FLORAL, labelEn: "Soft Florals", labelAr: "زهور ناعمة" },
  whiteflorals: { key: "whiteflorals", src: WHITE_FLORAL, labelEn: "White Florals", labelAr: "زهور بيضاء" },
  orangeblossom: { key: "orangeblossom", src: WHITE_FLORAL, labelEn: "Orange Blossom", labelAr: "زهر البرتقال" },
  cherryblossom: { key: "cherryblossom", src: WHITE_FLORAL, labelEn: "Cherry Blossom", labelAr: "زهر الكرز" },
  tuberose: { key: "tuberose", src: WHITE_FLORAL, labelEn: "Tuberose", labelAr: "توبروز" },
  // Sweet / resinous (amber photo)
  vanilla: { key: "vanilla", src: VANILLA, labelEn: "Vanilla", labelAr: "فانيليا" },
  amber: { key: "amber", src: AMBER, labelEn: "Amber", labelAr: "عنبر" },
  warmamber: { key: "warmamber", src: AMBER, labelEn: "Warm Amber", labelAr: "عنبر دافئ" },
  tonka: { key: "tonka", src: AMBER, labelEn: "Tonka", labelAr: "تونكا" },
  benzoin: { key: "benzoin", src: AMBER, labelEn: "Benzoin", labelAr: "بنزوين" },
  warmnotes: { key: "warmnotes", src: AMBER, labelEn: "Warm Notes", labelAr: "نوتات دافئة" },
  // Fruity (berries photo)
  berries: { key: "berries", src: BERRIES, labelEn: "Berries", labelAr: "توت" },
  redberries: { key: "redberries", src: BERRIES, labelEn: "Red Berries", labelAr: "توت أحمر" },
  redfruits: { key: "redfruits", src: BERRIES, labelEn: "Red Fruits", labelAr: "فواكه حمراء" },
  fruits: { key: "fruits", src: BERRIES, labelEn: "Fruits", labelAr: "فواكه" },
  strawberry: { key: "strawberry", src: BERRIES, labelEn: "Strawberry", labelAr: "فراولة" },
  blackcurrant: { key: "blackcurrant", src: BERRIES, labelEn: "Blackcurrant", labelAr: "كشمش أسود" },
  // Musk
  musk: { key: "musk", src: MUSK, labelEn: "Musk", labelAr: "مسك" },
  whitemusk: { key: "whitemusk", src: MUSK, labelEn: "White Musk", labelAr: "مسك أبيض" },
  // Woods
  oud: { key: "oud", src: OUD, labelEn: "Oud", labelAr: "عود" },
  sandalwood: { key: "sandalwood", src: SANDAL, labelEn: "Sandalwood", labelAr: "صندل" },
  cedarwood: { key: "cedarwood", src: SANDAL, labelEn: "Cedarwood", labelAr: "خشب الأرز" },
  woods: { key: "woods", src: WOODS, labelEn: "Woods", labelAr: "خشب" },
  lightwoods: { key: "lightwoods", src: WOODS, labelEn: "Light Woods", labelAr: "خشب خفيف" },
  warmwoods: { key: "warmwoods", src: WOODS, labelEn: "Warm Woods", labelAr: "خشب دافئ" },
  woodynotes: { key: "woodynotes", src: WOODS, labelEn: "Woody Notes", labelAr: "نوتات خشبية" },
  greennotes: { key: "greennotes", src: GREEN, labelEn: "Green Notes", labelAr: "نوتات خضراء" },
  lavender: { key: "lavender", src: LAVENDER, labelEn: "Lavender", labelAr: "خزامى" },
  // No clean photo yet → labelled token
  pear: { key: "pear", labelEn: "Pear", labelAr: "كمثرى" },
  caramel: { key: "caramel", labelEn: "Caramel", labelAr: "كراميل" },
  patchouli: { key: "patchouli", labelEn: "Patchouli", labelAr: "باتشولي" },
  vetiver: { key: "vetiver", labelEn: "Vetiver", labelAr: "فيتيفر" },
  lemon: { key: "lemon", labelEn: "Lemon", labelAr: "ليمون" },
  lime: { key: "lime", labelEn: "Lime", labelAr: "لايم" },
  citrus: { key: "citrus", labelEn: "Citrus", labelAr: "حمضيات" },
  marine: { key: "marine", labelEn: "Marine Notes", labelAr: "نوتات بحرية" },
  aquatic: { key: "aquatic", labelEn: "Aquatic Notes", labelAr: "نوتات مائية" },
  spices: { key: "spices", labelEn: "Spices", labelAr: "توابل" },
  leather: { key: "leather", labelEn: "Leather", labelAr: "جلد" },
  saffron: { key: "saffron", labelEn: "Saffron", labelAr: "زعفران" },
  dates: { key: "dates", labelEn: "Dates", labelAr: "تمر" },
  cream: { key: "cream", labelEn: "Cream", labelAr: "كريمة" },
  marshmallow: { key: "marshmallow", labelEn: "Marshmallow", labelAr: "مارشميلو" },
  bergamot: { key: "bergamot", labelEn: "Bergamot", labelAr: "برغموت" },
  herbal: { key: "herbal", labelEn: "Herbal Notes", labelAr: "أعشاب" },
  herbs: { key: "herbs", labelEn: "Aromatic Herbs", labelAr: "أعشاب عطرية" },
  pistachio: { key: "pistachio", labelEn: "Pistachio", labelAr: "فستق" },
  honey: { key: "honey", labelEn: "Honey", labelAr: "عسل" },
  milk: { key: "milk", labelEn: "Milk", labelAr: "حليب" },
  ginger: { key: "ginger", labelEn: "Ginger", labelAr: "زنجبيل" },
  mint: { key: "mint", labelEn: "Mint", labelAr: "نعناع" },
};

/**
 * EXACT ingredients per perfume (from the brand scent sheet), keyed by
 * product id. Order preserved; the UI shows up to 5.
 */
export const PRODUCT_INGREDIENTS: Record<string, string[]> = {
  "3": ["pear", "jasmine", "caramel", "patchouli", "sandalwood"], // Qamarain Rose
  "4": ["lemon", "lime", "jasmine", "orangeblossom", "tonka"], // Qamarain Velvet
  "23": ["softflorals", "fruits", "musk", "vanilla", "lightwoods"], // Sapphire Paradise
  "16": ["citrus", "lavender", "marine", "musk", "amber"], // Azure Scent
  "21": ["spices", "amber", "leather", "woods", "musk"], // Soul Bruno
  "20": ["softflorals", "rose", "musk", "vanilla", "warmwoods"], // Anna Wardi
  "29": ["redfruits", "rose", "vanilla", "musk", "amber"], // Farsah (Fursa)
  "28": ["redfruits", "rose", "vanilla", "amber", "musk"], // L'Amour Rouge
  "30": ["woods", "musk", "amber", "spices"], // Wajahah
  "27": ["oud", "vanilla", "musk", "amber", "woods"], // Sweet Oud
  "2": ["saffron", "dates", "amber", "vetiver"], // Rehal Desert
  "19": ["oud", "woods", "amber", "musk", "spices"], // Al Oud Al Azraq (≈ Al Oud Al Ateeq)
  "22": ["whiteflorals", "musk", "vanilla", "amber", "woods"], // Hayman Malaki
  "24": ["whitemusk", "softflorals", "lightwoods", "amber"], // White Heart
  "25": ["citrus", "softflorals", "musk", "woods", "amber"], // Hilarious
  "17": ["softflorals", "rose", "musk", "vanilla", "warmamber"], // Cleo
  "15": ["citrus", "spices", "woods", "amber", "musk"], // Hamilton
  "1": ["greennotes", "woods", "musk", "amber"], // Rehal Forest
  "7": ["strawberry", "redberries", "lemon", "orangeblossom", "musk"], // Musk Al Ruman
  "8": ["bergamot", "rose", "caramel", "woods", "vanilla"], // Asturi Wood
  "9": ["woodynotes", "spices", "warmnotes", "musk"], // Asturi Extreme
  "6": ["oud", "woods", "vanilla", "sandalwood", "herbal"], // Ameer Al Oud
  "11": ["woods", "amber", "musk", "spices", "warmnotes"], // Prime 26N
  "26": ["oud", "spices", "woods", "amber", "musk"], // Mulham Nawar
  "12": ["citrus", "aquatic", "herbs", "woods", "musk"], // The Story Sport
  "13": ["pistachio", "cherryblossom", "honey", "orangeblossom", "milk"], // Caramel Latte
  "14": ["blackcurrant", "ginger", "orangeblossom", "jasmine", "tuberose"], // Deema Sweet
  "18": ["lavender", "mint", "benzoin", "tonka", "woods"], // Elixir De Homme
};

/** Scent-family fallback for products not in the scent sheet. */
const CATEGORY_INGREDIENTS: Record<string, string[]> = {
  floral: ["rose", "jasmine", "musk", "vanilla"],
  fresh: ["lavender", "jasmine", "berries", "musk"],
  oriental: ["amber", "oud", "vanilla", "musk"],
  woody: ["oud", "sandalwood", "amber", "musk"],
  powdery: ["vanilla", "jasmine", "musk", "rose"],
};

const KEYWORD_MAP: Array<[RegExp, string]> = [
  [/rose|وردة|ورد|وردي/i, "rose"],
  [/jasmine|floral|flower|زهر|زهري|ياسمين/i, "jasmine"],
  [/oud|agarwood|عود/i, "oud"],
  [/sandal|cedar|صندل|أرز/i, "sandalwood"],
  [/wood|woody|خشب|خشبي/i, "woods"],
  [/amber|oriental|عنبر|عنبري|شرقي|desert|صحراو/i, "amber"],
  [/vanilla|sweet|sugar|فانيل|حلو|سكر/i, "vanilla"],
  [/musk|velvet|powder|مسك|مخمل|بودر/i, "musk"],
  [/berr|fruit|fruity|توت|فاكهة|فواكه/i, "berries"],
  [/lavender|fresh|green|aquatic|citrus|خزامى|منعش|أخضر|حمضي/i, "lavender"],
];

const DEFAULT_SET = ["rose", "amber", "musk", "vanilla"];

/** Resolve the list of ingredients to show for a product (up to 5). */
export function ingredientsForProduct(product: Product): Ingredient[] {
  // 0. Real photographed notes for this perfume (from its supplied photo set).
  //    Each photo is the actual ingredient, so we show it directly.
  const photographed = productNotes[product.id];
  if (photographed && photographed.length > 0) {
    return photographed.slice(0, 5).map((n) => ({
      key: n.src,
      src: n.src,
      labelEn: n.labelEn,
      labelAr: n.labelAr,
    }));
  }

  // 1. Exact list from the scent sheet.
  const exact = PRODUCT_INGREDIENTS[product.id];
  if (exact) {
    return exact.map((k) => INGREDIENTS[k]).filter(Boolean).slice(0, 5);
  }

  // 2. Fallback: derive from the product's own text, then category.
  const keys: string[] = [];
  const add = (k: string) => {
    if (k && INGREDIENTS[k] && !keys.includes(k)) keys.push(k);
  };
  const text = [product.nameEn, product.nameAr, product.descriptionEn, product.descriptionAr]
    .join(" ")
    .toLowerCase();
  for (const [re, key] of KEYWORD_MAP) {
    if (keys.length >= 4) break;
    if (re.test(text)) add(key);
  }
  if (keys.length < 4) {
    const set = CATEGORY_INGREDIENTS[product.category] ?? DEFAULT_SET;
    for (const key of set) {
      if (keys.length >= 4) break;
      add(key);
    }
  }
  return keys.slice(0, 4).map((k) => INGREDIENTS[k]);
}
