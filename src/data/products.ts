import { CategorySlug } from "./categories";

export type DosageForm = "Liquid" | "Powder" | "Bolus" | "Oral Suspension";

export interface ProductSpecification {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  categoryName: string;
  form: DosageForm;
  targetSpecies: string[];
  shortDescription: string;
  introduction: string;
  /** Verified composition rows only; null indicates full dossier pending confirmation */
  compositionNote: string;
  packagingNote: string;
  usageGuidanceNote: string;
  specifications: ProductSpecification[];
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
  featured: boolean;
  /** Clearly marks records awaiting official technical datasheet confirmation */
  verificationStatus: "public-catalog-name-verified";
}

export const PRODUCTS: Product[] = [
  {
    slug: "oliv-liver-tonic",
    name: "Oliv",
    category: "cattle-nutrition",
    categoryName: "Cattle Nutrition",
    form: "Liquid",
    targetSpecies: ["Cattle", "Buffalo", "Livestock"],
    shortDescription:
      "Veterinary herbal liver tonic formulated to support hepatic function, digestion, and metabolic efficiency.",
    introduction:
      "Oliv is Authgrow Herbals' veterinary herbal liver tonic designed for dairy cattle and livestock. It is part of our foundational bovine nutrition portfolio supporting healthy feed conversion and overall vitality.",
    compositionNote:
      "Verified botanical and nutritional composition sheet is furnished directly with official product literature upon technical enquiry.",
    packagingNote:
      "Supplied in pharmaceutical-grade HDPE containers. Exact pack volumes (e.g., 500 ml, 1 L, 5 L) confirmed per regional distributor order sheet.",
    usageGuidanceNote:
      "Administer strictly as directed on the product label or as advised by a qualified veterinarian. Official dosage chart supplied with batch documentation.",
    specifications: [
      { label: "Product Type", value: "Veterinary Herbal Liver Tonic" },
      { label: "Dosage Form", value: "Oral Liquid" },
      { label: "Target Species", value: "Cattle, Buffalo & Ruminants" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      {
        label: "Pack Sizes",
        value: "Confirmed on distributor enquiry",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Store in a cool, dry place away from direct sunlight" },
    ],
    images: [
      {
        src: "/images/product-liquid.jpg",
        alt: "Pharmaceutical-grade HDPE veterinary liquid bottle representing Authgrow Herbals liquid formulations",
        caption: "Representative HDPE container format (official product label applied per batch)",
      },
      {
        src: "/images/cattle-nutrition.jpg",
        alt: "Dairy cattle feeding in a clean modern barn",
        caption: "Intended for dairy cattle and ruminant nutrition management",
      },
    ],
    featured: true,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "authcool-super",
    name: "Authcool Super",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Powder",
    targetSpecies: ["Poultry", "Broilers", "Layers"],
    shortDescription:
      "Poultry feed supplement powder developed to support immune readiness and flock resilience during stress.",
    introduction:
      "Authcool Super is a specialized poultry feed supplement powder listed in Authgrow Herbals' poultry range, intended to assist immune responsiveness and help maintain flock comfort.",
    compositionNote:
      "Exact active herbal and nutritional breakdown is provided in the official Authgrow Herbals product dossier upon request.",
    packagingNote:
      "Moisture-barrier sealed pouch / jar packaging designed for poultry farm feed-mixing hygiene. Pack weights confirmed upon enquiry.",
    usageGuidanceNote:
      "Use according to label directions or veterinary nutritionist recommendations for broiler and layer flocks.",
    specifications: [
      { label: "Product Type", value: "Poultry Feed Supplement" },
      { label: "Dosage Form", value: "Water-soluble / Feed-mix Powder" },
      { label: "Target Species", value: "Poultry (Broilers & Layers)" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      {
        label: "Pack Sizes",
        value: "Confirmed on distributor enquiry",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Keep container tightly sealed in a dry environment" },
    ],
    images: [
      {
        src: "/images/product-powder.jpg",
        alt: "Sealed veterinary nutrition powder container and stainless scoop representing Authcool Super",
        caption: "Representative sealed powder packaging format",
      },
      {
        src: "/images/category-poultry.jpg",
        alt: "Healthy poultry flock in a clean well-ventilated barn",
        caption: "Formulated for commercial broiler and layer management",
      },
    ],
    featured: true,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "vito-min-plus",
    name: "Vito-Min-Plus",
    category: "mineral-supplements",
    categoryName: "Mineral Supplements",
    form: "Bolus",
    targetSpecies: ["Cattle", "Buffalo"],
    shortDescription:
      "Vitamin and mineral bolus formulation supporting nutritional balance and reproductive readiness in cattle.",
    introduction:
      "Vito-Min-Plus combines essential vitamins and trace minerals in a convenient bolus format for dairy cattle and buffaloes, addressing dietary mineral gaps.",
    compositionNote:
      "Verified per-bolus vitamin and mineral assay is supplied with official product documentation.",
    packagingNote:
      "Hygienic blister-pack / canister presentation protecting bolus integrity. Box counts confirmed per trade order.",
    usageGuidanceNote:
      "Administer orally as advised on the official product insert or under veterinary supervision.",
    specifications: [
      { label: "Product Type", value: "Vitamin & Mineral Supplement" },
      { label: "Dosage Form", value: "Bolus" },
      { label: "Target Species", value: "Dairy Cattle & Buffaloes" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      {
        label: "Pack Sizes",
        value: "Confirmed on distributor enquiry",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Store below 30°C in a dry, shaded area" },
    ],
    images: [
      {
        src: "/images/product-bolus.jpg",
        alt: "Clean veterinary canister and blister pack representing Vito-Min-Plus bolus format",
        caption: "Representative pharmaceutical bolus packaging format",
      },
      {
        src: "/images/category-minerals.jpg",
        alt: "Natural mineral crystals and botanical ingredients",
        caption: "Balanced vitamin and mineral supplementation",
      },
    ],
    featured: true,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "ut-m",
    name: "UT-M",
    category: "veterinary-care",
    categoryName: "Veterinary Care",
    form: "Liquid",
    targetSpecies: ["Cattle", "Buffalo"],
    shortDescription:
      "Veterinary uterine tonic formulated to support post-partum reproductive care in dairy livestock.",
    introduction:
      "UT-M is Authgrow Herbals' dedicated uterine tonic within our Veterinary Care line, formulated to support bovine reproductive hygiene and recovery under veterinary guidance.",
    compositionNote:
      "Complete herbal extract specification and batch COA details are furnished to veterinarians and distributors on request.",
    packagingNote:
      "Supplied in sealed HDPE bottles with tamper-evident closures.",
    usageGuidanceNote:
      "For veterinary use. Follow official pack insert directions or veterinarian instructions.",
    specifications: [
      { label: "Product Type", value: "Veterinary Uterine Tonic" },
      { label: "Dosage Form", value: "Oral Liquid" },
      { label: "Target Species", value: "Cattle & Buffaloes" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      {
        label: "Pack Sizes",
        value: "Confirmed on distributor enquiry",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Keep tightly closed in a cool, dark place" },
    ],
    images: [
      {
        src: "/images/product-liquid.jpg",
        alt: "Clean veterinary HDPE liquid bottle representing UT-M uterine tonic",
        caption: "Representative HDPE veterinary liquid presentation",
      },
      {
        src: "/images/category-vet-care.jpg",
        alt: "Veterinarian examining a healthy dairy cow",
        caption: "Intended for veterinary-guided livestock reproductive care",
      },
    ],
    featured: true,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "respi-2",
    name: "Respi-2",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Liquid",
    targetSpecies: ["Poultry"],
    shortDescription:
      "Liquid nutritional supplement formulated for respiratory comfort and management in poultry flocks.",
    introduction:
      "Respi-2 is a liquid poultry supplement from Authgrow Herbals designed to support respiratory wellness and flock comfort during seasonal transitions and environmental stress.",
    compositionNote:
      "Official formulation breakdown is supplied with the product technical datasheet.",
    packagingNote: "Tamper-evident HDPE liquid bottle presentation.",
    usageGuidanceNote:
      "Administer via drinking water as specified in official product guidelines or by an avian veterinarian.",
    specifications: [
      { label: "Product Type", value: "Poultry Respiratory Care Liquid" },
      { label: "Dosage Form", value: "Liquid Supplement" },
      { label: "Target Species", value: "Poultry" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Store in a cool, dry place" },
    ],
    images: [
      {
        src: "/images/product-liquid.jpg",
        alt: "HDPE veterinary bottle representing Respi-2 liquid supplement",
        caption: "Representative HDPE liquid packaging",
      },
    ],
    featured: false,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "hemolyte",
    name: "Hemolyte",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Liquid",
    targetSpecies: ["Poultry"],
    shortDescription:
      "Liquid supplement packaged in HDPE bottles to support poultry hydration and nutritional vitality.",
    introduction:
      "Hemolyte is part of Authgrow Herbals' liquid poultry health portfolio, supporting flock hydration and nutritional resilience across growing phases.",
    compositionNote:
      "Full active component specifications are supplied directly through official product documentation.",
    packagingNote: "Supplied in durable HDPE bottles for farm storage.",
    usageGuidanceNote:
      "Dilute and administer per label instructions or veterinary nutritionist advice.",
    specifications: [
      { label: "Product Type", value: "Poultry Liquid Supplement" },
      { label: "Dosage Form", value: "Liquid" },
      { label: "Target Species", value: "Poultry" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Keep out of direct sunlight" },
    ],
    images: [
      {
        src: "/images/product-liquid.jpg",
        alt: "HDPE bottle representing Hemolyte poultry supplement",
        caption: "Representative HDPE container format",
      },
    ],
    featured: false,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "authvit-c",
    name: "Authvit-C",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Powder",
    targetSpecies: ["Poultry", "Livestock"],
    shortDescription:
      "Vitamin supplement formulated to support flock nutrition and stress resilience.",
    introduction:
      "Authvit-C provides targeted vitamin supplementation within the Authgrow Herbals poultry nutrition portfolio, supporting routine flock care.",
    compositionNote:
      "Exact potency and carrier specifications are furnished on the official datasheet.",
    packagingNote: "Sealed protective pouch / jar packaging.",
    usageGuidanceNote:
      "Mix uniformly in feed or drinking water per official dosage instructions.",
    specifications: [
      { label: "Product Type", value: "Vitamin Feed Supplement" },
      { label: "Dosage Form", value: "Powder" },
      { label: "Target Species", value: "Poultry" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Store sealed in a cool, dry place" },
    ],
    images: [
      {
        src: "/images/product-powder.jpg",
        alt: "Sealed powder jar representing Authvit-C supplement",
        caption: "Representative sealed powder packaging",
      },
    ],
    featured: false,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "liquid-calcium-cattle",
    name: "Liquid Calcium (Cattle)",
    category: "cattle-nutrition",
    categoryName: "Cattle Nutrition",
    form: "Oral Suspension",
    targetSpecies: ["Cattle", "Buffalo"],
    shortDescription:
      "Oral liquid calcium supplement designed to support dairy cattle nutrition and lactation mineral needs.",
    introduction:
      "Authgrow Herbals Liquid Calcium is developed for high-yielding dairy cows and buffaloes to help maintain dietary calcium availability during lactation and post-calving periods.",
    compositionNote:
      "Exact calcium, phosphorus, and vitamin co-factor concentrations are supplied via official product documentation.",
    packagingNote: "HDPE handled bottles and farm cans.",
    usageGuidanceNote:
      "Shake well before use. Administer orally according to label or veterinarian guidance.",
    specifications: [
      { label: "Product Type", value: "Bovine Calcium Supplement" },
      { label: "Dosage Form", value: "Oral Liquid Suspension" },
      { label: "Target Species", value: "Dairy Cattle & Buffaloes" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Keep cap tightly closed at room temperature" },
    ],
    images: [
      {
        src: "/images/product-liquid.jpg",
        alt: "Handled HDPE bottle representing Liquid Calcium for cattle",
        caption: "Representative 1L handled HDPE bottle format",
      },
    ],
    featured: false,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "bhukad-ds",
    name: "Bhukad + DS",
    category: "cattle-nutrition",
    categoryName: "Cattle Nutrition",
    form: "Bolus",
    targetSpecies: ["Cattle", "Buffalo"],
    shortDescription:
      "Digestive and appetite support formulation developed for cattle and livestock nutrition.",
    introduction:
      "Bhukad + DS is formulated to support normal appetite, ruminal digestion, and feed intake in dairy cattle and livestock.",
    compositionNote:
      "Verified herbal and digestive constituent specifications are available upon formal technical request.",
    packagingNote: "Protected blister / box packaging.",
    usageGuidanceNote:
      "Administer orally as directed on official pack literature or by a veterinarian.",
    specifications: [
      { label: "Product Type", value: "Appetite & Digestive Supplement" },
      { label: "Dosage Form", value: "Bolus / Feed Mix" },
      { label: "Target Species", value: "Cattle & Buffaloes" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Keep in a dry, cool storage area" },
    ],
    images: [
      {
        src: "/images/product-bolus.jpg",
        alt: "Blister pack and canister representing Bhukad + DS",
        caption: "Representative protective bolus presentation",
      },
    ],
    featured: false,
    verificationStatus: "public-catalog-name-verified",
  },
  {
    slug: "multi-plus-h",
    name: "Multi Plus H",
    category: "mineral-supplements",
    categoryName: "Mineral Supplements",
    form: "Liquid",
    targetSpecies: ["Cattle", "Poultry", "Livestock"],
    shortDescription:
      "Multi-vitamin and mineral liquid blend supporting general vitality and nutritional balance.",
    introduction:
      "Multi Plus H is a versatile liquid multi-vitamin and mineral supplement engineered for balanced nutritional support across dairy and poultry operations.",
    compositionNote:
      "Full vitamin and trace-element specification is provided in the official Authgrow Herbals product sheet.",
    packagingNote: "Tamper-evident HDPE bottle presentation.",
    usageGuidanceNote:
      "Use as recommended on the product label or per veterinary nutritionist formulation.",
    specifications: [
      { label: "Product Type", value: "Multi-Vitamin & Mineral Blend" },
      { label: "Dosage Form", value: "Oral Liquid" },
      { label: "Target Species", value: "Cattle, Poultry & Livestock" },
      {
        label: "Composition & Assay",
        value: "Available on official Technical Data Sheet (TDS)",
        isPlaceholder: true,
      },
      { label: "Storage", value: "Store away from heat and moisture" },
    ],
    images: [
      {
        src: "/images/product-liquid.jpg",
        alt: "HDPE bottle representing Multi Plus H vitamin mineral blend",
        caption: "Representative HDPE container format",
      },
    ],
    featured: false,
    verificationStatus: "public-catalog-name-verified",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
