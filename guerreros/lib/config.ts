// ============================================================
// +GUERREROS — SITE CONFIG
// Every editable business variable lives here. Wire this file
// to a CMS or admin panel later without touching component code.
// ============================================================

export type Size = "XS" | "S" | "M" | "L" | "XL";

export interface Product {
  id: string;
  name: string;
  codename: string; // "choose your weapon" label
  description: string;
  image: string;
  price: number; // preorder price, in EUR
  compareAtPrice: number; // crossed-out original price
  sizes: Size[];
}

export interface ProductionStep {
  label: string;
  status: "done" | "active" | "pending";
}

export const SITE = {
  brand: "+GUERREROS",
  tagline: "ONLY FOR THE HARD TO KILL.",
  currency: "€",
};

// Launch date drives the countdown. Update this single value to
// reschedule the entire site's countdown.
export const LAUNCH_DATE = "2026-08-01T00:00:00-00:00";

// Reserved units toward the limited first-drop cap.
export const RESERVED_UNITS = 27;
export const TOTAL_UNITS = 100;

export const PRODUCTION_STATUS: ProductionStep[] = [
  { label: "Design", status: "done" },
  { label: "Samples", status: "done" },
  { label: "Manufacturing", status: "active" },
  { label: "Shipping", status: "pending" },
];

export const PROMO_CODES: Record<string, number> = {
  // code: percentage discount
  HARD10: 10,
  WARPATH: 15,
};

export const PRODUCTS: Product[] = [
  {
    id: "AKapital-tee",
    name: "AKapital TEE",
    codename: "UNIT 01 / AKapital",
    description: "Built for war.",
    image:
      "/assets/AK47backwalk.jpeg",
    price: 37,
    compareAtPrice: 49,
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "HardToKill-tee",
    name: "HARD TO KILL TEE",
    codename: "UNIT 02 / HardToKill",
    description: "Only for the hard to kill.",
    image:
      "/assets/HardtokillBacjwalk.jpeg",
    price: 37,
    compareAtPrice: 49,
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "Caution-tee",
    name: "CAUTION TEE",
    codename: "UNIT 03 / CAUTION",
    description: "Caution, we are +guerreros fighters.",
    image:
      "/assets/Cautiondooropen.jpeg",
    price: 37,
    compareAtPrice: 49,
    sizes: ["XS", "S", "M", "L", "XL"],
  },
];

export const LOOKBOOK_IMAGES = [
  "/assets/ak47saltandovalla.jpeg",
  "/assets/cautionsmoke.jpeg",
  "/assets/ak47entrandoring.jpeg",
  "/assets/HTKsaco.jpeg",
  "/assets/ak47nightwalk.jpeg",
  "/assets/cautiontiros.jpeg",
];

export const EARLY_ATHLETES = [
  { name: "SLOT RESERVED", role: "AMBASSADOR — TBA" },
  { name: "SLOT RESERVED", role: "AMBASSADOR — TBA" },
  { name: "SLOT RESERVED", role: "AMBASSADOR — TBA" },
  { name: "SLOT RESERVED", role: "AMBASSADOR — TBA" },
];

export const FAQ_ITEMS = [
  {
    q: "When will my preorder ship?",
    a: "Production is underway now. All preorders ship in a single wave once manufacturing and QC are complete — tracking goes out by email the moment your unit leaves the warehouse.",
  },
  {
    q: "Can I return or exchange?",
    a: "Yes. You have 14 days from delivery to request a size exchange or return, provided the piece is unworn with tags attached.",
  },
  {
    q: "Why preorder instead of buying later?",
    a: "The first drop is capped at 200 units at the Early Supporter price. Once the cap is hit, remaining stock (if any) releases at full retail — no guarantees on size or availability.",
  },
  {
    q: "How does sizing run?",
    a: "True to size with a boxy, structured fit. If you're between sizes and prefer a tighter look, size down. Full measurements are included in your confirmation email.",
  },
  {
    q: "What happens after I preorder?",
    a: "You get an order confirmation, a spot in the referral program, and production updates as we hit each milestone — design, samples, manufacturing, shipping.",
  },
];
