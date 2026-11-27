export type CategorySlug =
  | "cattle-nutrition"
  | "poultry-nutrition"
  | "mineral-supplements"
  | "veterinary-care";

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  shortLabel: string;
  description: string;
  editorialFocus: string;
  targetAudience: string;
  image: string;
  imageAlt: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "cattle-nutrition",
    name: "Cattle Nutrition",
    shortLabel: "Dairy & Ruminants",
    description:
      "Liquid calcium formulations, herbal liver tonics, and digestive support designed for dairy cows and buffaloes.",
    editorialFocus:
      "Targeted nutritional support for lactation, metabolic balance, and healthy digestion across commercial and smallholder dairy farms.",
    targetAudience: "Dairy Farmers & Cattle Nutritionists",
    image: "/images/cattle-nutrition.jpg",
    imageAlt:
      "Healthy dairy cows feeding on fresh green fodder in a sunlit modern dairy barn",
  },
  {
    slug: "poultry-nutrition",
    name: "Poultry Nutrition",
    shortLabel: "Broilers & Layers",
    description:
      "Feed supplements and liquid additives supporting respiratory comfort, immune readiness, and flock resilience.",
    editorialFocus:
      "Practical nutritional and supportive solutions crafted for modern broiler and layer operations.",
    targetAudience: "Poultry Integrators & Farm Owners",
    image: "/images/category-poultry.jpg",
    imageAlt:
      "Healthy white broiler poultry flock feeding comfortably in a clean, sunlit modern poultry house",
  },
  {
    slug: "mineral-supplements",
    name: "Mineral Supplements",
    shortLabel: "Vitamins & Trace Minerals",
    description:
      "Balanced multi-vitamin and trace mineral formulations supporting overall vitality and nutritional adequacy.",
    editorialFocus:
      "Foundational micronutrient and mineral supplementation bridging seasonal fodder and feed ration gaps.",
    targetAudience: "Livestock Operations & Feed Retailers",
    image: "/images/category-minerals.jpg",
    imageAlt:
      "Natural mineral crystals and dried botanical ingredients arranged with clean apothecary glassware",
  },
  {
    slug: "veterinary-care",
    name: "Veterinary Care",
    shortLabel: "Clinical & Reproductive Support",
    description:
      "Specialized veterinary tonics and bolus formulations supporting reproductive health and clinical animal management.",
    editorialFocus:
      "Reliable veterinary formulations developed to assist practitioners and livestock caretakers.",
    targetAudience: "Veterinary Professionals & Clinics",
    image: "/images/category-vet-care.jpg",
    imageAlt:
      "Veterinarian examining a healthy dairy cow inside a clean, well-lit farm facility",
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((cat) => cat.slug === slug);
}
