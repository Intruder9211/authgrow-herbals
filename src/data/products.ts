import { CategorySlug } from "./categories";

export type DosageForm =
  | "Liquid"
  | "Powder"
  | "Bolus"
  | "Oral Gel"
  | "Powder & Liquid";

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
  compositionNote: string;
  packagingNote: string;
  usageGuidanceNote: string;
  indiamartUrl: string;
  specifications: ProductSpecification[];
  images: {
    src: string;
    alt: string;
    caption: string;
    isOriginal?: boolean;
  }[];
  featured: boolean;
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
      "Oliv is Authgrow Herbals' flagship veterinary herbal liver tonic supplied in multiple HDPE pack sizes for dairy cattle and livestock operations.",
    compositionNote:
      "Verified botanical liver-support composition; full quantitative assay available on official product literature and IndiaMART listing.",
    packagingNote:
      "Available in durable HDPE cans and handled bottles (multiple farm & retail volumes).",
    usageGuidanceNote:
      "Administer orally as directed on the bottle label or as advised by a qualified veterinarian.",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/veterinary-liver-tonic-25241833197.html",
    specifications: [
      { label: "Product Type", value: "Veterinary Herbal Liver Tonic" },
      { label: "Dosage Form", value: "Oral Liquid" },
      { label: "Target Species", value: "Cattle, Buffalo & Livestock" },
      {
        label: "Pack Formats",
        value: "Retail Bottles & Bulk HDPE Jerrycans",
      },
      {
        label: "Storage",
        value: "Store in a cool, dry place away from direct sunlight",
      },
    ],
    images: [
      {
        src: "/images/original/06-oliv-veterinary-liver-tonic-500x500.jpeg",
        alt: "Authgrow Herbals Oliv Veterinary Liver Tonic original bottle and jerrycan packs",
        caption: "Original Authgrow Herbals Oliv packaging lineup",
        isOriginal: true,
      },
      {
        src: "/images/cattle-nutrition.jpg",
        alt: "Dairy cattle feeding in a clean modern barn",
        caption: "Designed for dairy cattle and ruminant liver nutrition",
      },
    ],
    featured: true,
  },
  {
    slug: "ag-shakti",
    name: "AG-Shakti",
    category: "cattle-nutrition",
    categoryName: "Cattle Nutrition",
    form: "Liquid",
    targetSpecies: ["Cattle", "Buffalo"],
    shortDescription:
      "High-energy liquid nutrition supplement for cattle containing Calcium Lactate, Olive Oil, Safed Musli, Niacinamide, Glycerin, and Honey.",
    introduction:
      "AG-Shakti is a 1-litre high-energy liquid cattle feed supplement manufactured by Authgrow Herbals to provide rapid energy support and nutritional balance around calving and peak lactation.",
    compositionNote:
      "Each litre contains Calcium Lactate (50 g), Olive oil (30 g), Safed musli extract (20 g), Niacinamide (15 g), Pueraria mirifica extract (10 g), Glycerin (350 ml), Purified Honey (100 ml), Panax Ginseng liquid extract (15 ml), Purified water q.s. (per printed label).",
    packagingNote: "Supplied in 1 Litre retail pack (36 months shelf life from manufacture).",
    usageGuidanceNote:
      "Cattle: 100 – 200 ml daily or as directed by the Veterinarian. Shake well before use. Not for medicinal use / animal use only.",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
    specifications: [
      { label: "Product Type", value: "High Energy Cattle Nutrition Supplement" },
      { label: "Dosage Form", value: "Oral Liquid" },
      { label: "Net Contents", value: "1 Litre" },
      { label: "Recommended Usage", value: "100 – 200 ml daily or as advised by Vet" },
      { label: "Storage", value: "Store below 30°C in a dry place; protect from light" },
    ],
    images: [
      {
        src: "/images/original/13-product-jpeg-500x500.jpg",
        alt: "AG-Shakti High Energy Nutrition Supplement for Cattle original label and composition",
        caption: "Original AG-Shakti label showing verified composition and usage",
        isOriginal: true,
      },
      {
        src: "/images/cattle-nutrition.jpg",
        alt: "Healthy dairy cows feeding cleanly",
        caption: "High-energy cattle supplement for dairy animals",
      },
    ],
    featured: true,
  },
  {
    slug: "bhukad-ds",
    name: "Bhukad + DS Bolus",
    category: "cattle-nutrition",
    categoryName: "Cattle Nutrition",
    form: "Bolus",
    targetSpecies: ["Cattle", "Equine", "Sheep", "Goat"],
    shortDescription:
      "Digestive and appetite bolus combining Activated Charcoal, Live Yeast Culture, Lactobacillus, Amino Acids, and Liver Extract.",
    introduction:
      "Bhukad + DS Bolus is formulated to support normal appetite, ruminal flora, and digestive recovery across cattle, horses, sheep, and goats.",
    compositionNote:
      "Activated Charcoal, Live Yeast Culture, Live Lactobacillus BC Sporogenous Culture, Amino acids, and Liver extract Bolus (per printed box).",
    packagingNote: "10 x 4 Bolus box presentation.",
    usageGuidanceNote:
      "Administer orally as directed on the pack or by a veterinary practitioner.",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/bhukad-plus-ds-animal-feed-supplement-2855474468355.html",
    specifications: [
      { label: "Product Type", value: "Appetite & Digestive Bolus" },
      { label: "Dosage Form", value: "Bolus" },
      { label: "Pack Size", value: "10 x 4 Bolus" },
      { label: "Target Species", value: "Cattle, Equine, Sheep & Goat" },
      { label: "Storage", value: "Keep in a cool, dry place" },
    ],
    images: [
      {
        src: "/images/original/05-bhukad-plus-ds-animal-feed-supplement-500x500.jpeg",
        alt: "Authgrow Herbals Bhukad + DS Bolus 10x4 box packaging",
        caption: "Original Bhukad + DS 10x4 Bolus pack",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "auth-gel-booster",
    name: "Auth-Gel Booster",
    category: "cattle-nutrition",
    categoryName: "Cattle Nutrition",
    form: "Oral Gel",
    targetSpecies: ["Cattle", "Buffalo"],
    shortDescription:
      "Fast-dissolving oral gel supplement designed to help address calcium deficiency in dairy animals.",
    introduction:
      "Auth-Gel Booster is an easy-to-administer long-neck oral gel bottle formulation developed for rapid absorption to support dairy cattle during calcium demand.",
    compositionNote:
      "Full calcium and ionic mineral profile provided on official product bottle label and technical sheet.",
    packagingNote: "Long-neck drench bottles designed for safe oral administration.",
    usageGuidanceNote:
      "Administer orally carefully per bottle instructions or veterinary supervision.",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/animal-feed-supplement-23825830648.html",
    specifications: [
      { label: "Product Type", value: "Oral Calcium Gel Booster" },
      { label: "Dosage Form", value: "Oral Gel" },
      { label: "Target Species", value: "Dairy Cattle & Buffaloes" },
      {
        label: "Composition Details",
        value: "Supplied on official Technical Data Sheet",
        isPlaceholder: true,
      },
    ],
    images: [
      {
        src: "/images/original/10-product-jpeg-500x500.jpg",
        alt: "Auth-Gel Booster oral calcium drench bottles by Authgrow Herbals",
        caption: "Original Auth-Gel Booster drench bottle lineup",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "livres-liver-tonic",
    name: "Livres (500 ml)",
    category: "cattle-nutrition",
    categoryName: "Cattle Nutrition",
    form: "Liquid",
    targetSpecies: ["Cattle", "Livestock"],
    shortDescription:
      "500 ml veterinary liver tonic supporting antioxidant liver protection and healthy liver cell regeneration.",
    introduction:
      "Livres is a 500 ml veterinary liquid supplement formulated to protect hepatic tissue and support digestive vitality in livestock.",
    compositionNote:
      "Full herbal and nutritional composition details are printed on the pack and furnished upon enquiry.",
    packagingNote: "500 ml HDPE bottle with protective closure.",
    usageGuidanceNote:
      "Administer orally as advised on the bottle label or by a veterinarian.",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/500ml-veterinary-liver-tonic-2855474219891.html",
    specifications: [
      { label: "Product Type", value: "Veterinary Liver Tonic" },
      { label: "Dosage Form", value: "Liquid" },
      { label: "Pack Size", value: "500 ml" },
      { label: "Target Species", value: "Cattle & Livestock" },
    ],
    images: [
      {
        src: "/images/original/02-whatsapp-image-2024-12-18-at-5-16-00-pm-500x500.jpeg",
        alt: "Authgrow Herbals Livres 500ml Veterinary Liver Tonic bottle",
        caption: "Original Livres 500 ml bottle",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "hemolyte",
    name: "Hemolyte Liquid",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Liquid",
    targetSpecies: ["Poultry", "Broilers", "Layers"],
    shortDescription:
      "Poultry liquid supplement formulated as a supportive blood purifier and immune stimulant.",
    introduction:
      "Hemolyte Liquid is part of Authgrow Herbals' poultry health portfolio, packaged in distinctive capped bottles for farm drinking-water administration.",
    compositionNote:
      "Full active formulation details provided on product label and technical sheet.",
    packagingNote: "Tamper-evident HDPE bottle presentation.",
    usageGuidanceNote:
      "Mix in poultry drinking water per label instructions or avian veterinarian advice.",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/hemolyte-poultry-feed-supplement-23313239633.html",
    specifications: [
      { label: "Product Type", value: "Poultry Liquid Feed Supplement" },
      { label: "Dosage Form", value: "Liquid" },
      { label: "Target Species", value: "Poultry (Broilers & Layers)" },
      {
        label: "Composition Details",
        value: "Supplied on official Technical Data Sheet",
        isPlaceholder: true,
      },
    ],
    images: [
      {
        src: "/images/original/04-product-jpeg-500x500.jpeg",
        alt: "Authgrow Herbals Hemolyte Liquid poultry feed supplement bottle",
        caption: "Original Hemolyte Liquid bottle",
        isOriginal: true,
      },
      {
        src: "/images/category-poultry.jpg",
        alt: "Healthy poultry flock in clean farm house",
        caption: "For commercial poultry operations",
      },
    ],
    featured: true,
  },
  {
    slug: "respi-2",
    name: "Respi-2",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Powder & Liquid",
    targetSpecies: ["Poultry", "Livestock"],
    shortDescription:
      "Herbal feed additive in powder and liquid formats formulated for respiratory comfort and clear breathing.",
    introduction:
      "Respi-2 is Authgrow Herbals' herbal respiratory additive available in both bulk powder bags and liquid jerrycans/bottles for poultry and livestock.",
    compositionNote:
      "Herbal mucolytic, bronchodilator, expectorant, and respiratory-support blend (detailed specification on pack).",
    packagingNote:
      "Available in bulk kraft powder sacks as well as 1 L bottles and 5 L liquid cans.",
    usageGuidanceNote:
      "Poultry: 5–20 ml per 100 birds depending on age/stage, or mix in feed/water as labelled.",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
    specifications: [
      { label: "Product Type", value: "Herbal Respiratory Feed Additive" },
      { label: "Dosage Form", value: "Powder & Liquid" },
      { label: "Target Species", value: "Poultry & Livestock" },
      { label: "Storage", value: "Keep in a cool & dark place" },
    ],
    images: [
      {
        src: "/images/original/45-respi-2-poultry-feed-supplement-500x500.jpeg",
        alt: "Authgrow Herbals Respi-2 Powder bag and Liquid jerrycan packaging",
        caption: "Original Respi-2 Powder & Liquid product range",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "growup-2",
    name: "Growup-2",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Powder & Liquid",
    targetSpecies: ["Poultry", "Broilers", "Layers"],
    shortDescription:
      "Immunomodulator, adaptogenic, and anti-stressor growth promoter in powder and liquid presentations.",
    introduction:
      "Growup-2 supports healthy growth, appetite, feed utilization, and stress resilience across chicks, broilers, and layers.",
    compositionNote:
      "Immunomodulator and adaptogenic herbal nutrient blend; complete label assay available upon enquiry.",
    packagingNote: "Bulk powder bags, 5 L liquid cans, and 1 L bottles.",
    usageGuidanceNote:
      "Administer via feed or drinking water per printed dosage chart for chicks, broilers, and layers.",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
    specifications: [
      { label: "Product Type", value: "Herbal Growth Promoter & Anti-Stressor" },
      { label: "Dosage Form", value: "Powder & Liquid" },
      { label: "Target Species", value: "Chicks, Broilers & Layers" },
      { label: "Storage", value: "Keep in a cool & dark place" },
    ],
    images: [
      {
        src: "/images/original/15-growup-2-poultry-feed-supplement-500x500.jpeg",
        alt: "Authgrow Herbals Growup-2 Powder and Liquid poultry feed supplement",
        caption: "Original Growup-2 Powder & Liquid range",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "authkid",
    name: "Authkid",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Powder & Liquid",
    targetSpecies: ["Poultry", "Livestock"],
    shortDescription:
      "Herbal growth promoter tonic with diuretic action supporting poultry renal and metabolic wellness.",
    introduction:
      "Authkid is supplied in both powder pouches/sacks and handled liquid bottles to support poultry urinary wellness, appetite, and healthy flock development.",
    compositionNote:
      "Herbal formulation details printed on the front pouch specification table and available on enquiry.",
    packagingNote: "Available in kraft sacks, sealed retail pouches, and liquid bottles.",
    usageGuidanceNote:
      "Poultry dosage by bird stage (Chicks, Growers, Layers/Broilers) as printed on pack.",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/authkid-poultry-feed-supplement-22307378388.html",
    specifications: [
      { label: "Product Type", value: "Herbal Tonic with Diuretic Action" },
      { label: "Dosage Form", value: "Powder & Liquid" },
      { label: "Target Species", value: "Poultry & Livestock" },
      { label: "Storage", value: "Store in a cool, dry place" },
    ],
    images: [
      {
        src: "/images/original/07-authkid-poultry-feed-supplement-500x500.jpg",
        alt: "Authgrow Herbals Authkid Powder bag, pouch, and liquid bottle",
        caption: "Original Authkid Powder & Liquid packs",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "authliv",
    name: "Authliv Liquid",
    category: "poultry-nutrition",
    categoryName: "Poultry Nutrition",
    form: "Liquid",
    targetSpecies: ["Poultry"],
    shortDescription:
      "Combination of liver-boosting and appetite-stimulant herbs enriched with Silymarin for poultry.",
    introduction:
      "Authliv Liquid is formulated specifically for poultry flocks using liver-supporting and appetite-stimulating botanical extracts with Silymarin.",
    compositionNote:
      "Herbal liver-boosting combination with Silymarin; complete quantitative specs provided on TDS.",
    packagingNote: "Sealed HDPE bottles.",
    usageGuidanceNote:
      "Administer via poultry drinking water per pack directions or avian specialist advice.",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
    specifications: [
      { label: "Product Type", value: "Poultry Herbal Liver Tonic" },
      { label: "Dosage Form", value: "Liquid" },
      { label: "Key Component", value: "Liver-boosting herbs with Silymarin" },
      { label: "Target Species", value: "Poultry" },
    ],
    images: [
      {
        src: "/images/original/14-authliv-veterinary-liver-tonic-500x500.jpg",
        alt: "Authgrow Herbals Authliv Liquid poultry liver tonic bottle",
        caption: "Original Authliv Liquid bottle",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "authmin-b",
    name: "Authmin-B",
    category: "mineral-supplements",
    categoryName: "Mineral Supplements",
    form: "Liquid",
    targetSpecies: ["Poultry", "Chicks"],
    shortDescription:
      "Mineral tonic combining Vitamin B complex with Methionine, Lysine, Choline, and Vitamin C.",
    introduction:
      "Authmin-B is a bulk liquid mineral and amino-acid tonic supporting early chick growth, B-vitamin adequacy, and balanced poultry nutrition.",
    compositionNote:
      "Vitamin B complex with Methionine, Lysine, Choline, and Vit-C (exact concentrations printed on container).",
    packagingNote: "Supplied in handled HDPE jerrycans for poultry farms.",
    usageGuidanceNote:
      "Poultry: 10–20 ml per 100 birds via drinking water or as directed.",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
    specifications: [
      { label: "Product Type", value: "Vitamin B-Complex & Mineral Tonic" },
      { label: "Dosage Form", value: "Liquid" },
      { label: "Target Species", value: "Poultry & Chicks" },
      { label: "Key Nutrients", value: "B-Complex, Methionine, Lysine, Choline, Vit-C" },
    ],
    images: [
      {
        src: "/images/original/09-authmin-b-poultry-feed-supplement-500x500.jpeg",
        alt: "Authgrow Herbals Authmin-B Mineral Tonic jerrycan",
        caption: "Original Authmin-B jerrycan packaging",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "multi-plus-h",
    name: "Multi + H Liquid",
    category: "mineral-supplements",
    categoryName: "Mineral Supplements",
    form: "Liquid",
    targetSpecies: ["Cattle", "Equine", "Sheep", "Goat"],
    shortDescription:
      "100 ml multivitamin liquid supplement supporting overall livestock vitality and nutritional adequacy.",
    introduction:
      "Multi + H Liquid is a compact 100 ml multivitamin supplement packaged in a boxed bottle for cattle, horses, sheep, and goats.",
    compositionNote:
      "Multivitamin supplement for livestock; full technical sheet supplied upon enquiry.",
    packagingNote: "100 ml carton-packed bottle.",
    usageGuidanceNote:
      "Oral administration for livestock as printed on carton or directed by a veterinarian.",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/multi-plus-h-animal-feed-supplement-2855474353648.html",
    specifications: [
      { label: "Product Type", value: "Multivitamin Supplement for Livestock" },
      { label: "Dosage Form", value: "Oral Liquid" },
      { label: "Pack Size", value: "100 ml" },
      { label: "Target Species", value: "Cattle, Horse, Sheep & Goat" },
    ],
    images: [
      {
        src: "/images/original/01-multi-plus-h-animal-feed-supplement-500x500.jpeg",
        alt: "Authgrow Herbals Multi + H Liquid 100ml carton box",
        caption: "Original Multi + H Liquid 100 ml carton",
        isOriginal: true,
      },
    ],
    featured: true,
  },
  {
    slug: "multimin-a",
    name: "Multimin-A Liquid",
    category: "mineral-supplements",
    categoryName: "Mineral Supplements",
    form: "Liquid",
    targetSpecies: ["Poultry", "Cattle", "Buffalo", "Livestock"],
    shortDescription:
      "500 ml multivitamin liquid blend formulated for both poultry and dairy livestock.",
    introduction:
      "Multimin-A Liquid provides a convenient 500 ml multivitamin supplement suitable across poultry houses and cattle/buffalo farms.",
    compositionNote:
      "Full vitamin specification provided on bottle label and official datasheet.",
    packagingNote: "500 ml HDPE bottle.",
    usageGuidanceNote:
      "Use as recommended on bottle directions or by a veterinary nutritionist.",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/500ml-multimin-a-veterinary-feed-supplement-2855474293333.html",
    specifications: [
      { label: "Product Type", value: "Multivitamin Liquid for Poultry & Livestock" },
      { label: "Dosage Form", value: "Liquid" },
      { label: "Pack Size", value: "500 ml" },
      { label: "Target Species", value: "Poultry, Cattle & Buffalo" },
    ],
    images: [
      {
        src: "/images/original/08-500ml-multimin-a-veterinary-feed-supplement-500x500.jpeg",
        alt: "Authgrow Herbals Multimin-A Liquid 500ml bottle",
        caption: "Original Multimin-A 500 ml bottle",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "o-vit-mineral-mixture",
    name: "O-Vit Mineral Mixture",
    category: "mineral-supplements",
    categoryName: "Mineral Supplements",
    form: "Powder",
    targetSpecies: ["Cattle", "Buffalo", "Livestock"],
    shortDescription:
      "Balanced mineral mixture enriched with Multi-Vitamins, Amino Acids, and Choline Chloride.",
    introduction:
      "O-Vit Mineral Mixture is a powdered mineral and vitamin feed supplement jar formulated to bridge daily dietary mineral requirements in cattle and livestock.",
    compositionNote:
      "Balanced Mineral Mixture with Multi-Vitamins, Amino Acids & Choline Chloride (detailed assay on jar).",
    packagingNote: "Sealed dark-green HDPE jar.",
    usageGuidanceNote:
      "Mix uniformly in daily cattle/livestock feed ration per jar label instructions.",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
    specifications: [
      { label: "Product Type", value: "Balanced Mineral Mixture" },
      { label: "Dosage Form", value: "Powder" },
      { label: "Target Species", value: "Cattle & Livestock" },
      { label: "Key Nutrients", value: "Minerals, Multi-Vitamins, Amino Acids, Choline Chloride" },
    ],
    images: [
      {
        src: "/images/original/03-o-vit-mineral-mixture-feed-supplement-500x500.jpeg",
        alt: "O-Vit Mineral Mixture jar with Multi-Vitamins Amino Acids and Choline Chloride",
        caption: "Original O-Vit Mineral Mixture container",
        isOriginal: true,
      },
    ],
    featured: false,
  },
  {
    slug: "ut-m",
    name: "UT-M",
    category: "veterinary-care",
    categoryName: "Veterinary Care",
    form: "Liquid",
    targetSpecies: ["Cattle", "Buffalo", "Goat"],
    shortDescription:
      "1 Litre ecbolic uterine tonic formulated to support post-partum reproductive care in livestock.",
    introduction:
      "UT-M is Authgrow Herbals' 1-litre ecbolic uterine tonic developed within our Veterinary Care line to support post-calving uterine hygiene and recovery.",
    compositionNote:
      "Complete herbal uterine tonic specification supplied on official product label and TDS.",
    packagingNote: "1 Litre sealed HDPE bottle.",
    usageGuidanceNote:
      "For veterinary use. Follow official pack insert directions or veterinarian instructions.",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
    specifications: [
      { label: "Product Type", value: "Ecbolic Uterine Tonic" },
      { label: "Dosage Form", value: "Oral Liquid" },
      { label: "Pack Size", value: "1 Litre" },
      { label: "Target Species", value: "Cattle, Buffalo & Small Ruminants" },
    ],
    images: [
      {
        src: "/images/original/11-1l-utm-uterine-tonic-500x500.jpeg",
        alt: "Authgrow Herbals UT-M 1 Litre Ecbolic Uterine Tonic bottle",
        caption: "Original UT-M 1 Litre bottle",
        isOriginal: true,
      },
      {
        src: "/images/category-vet-care.jpg",
        alt: "Veterinarian examining a healthy dairy cow",
        caption: "Veterinary-guided livestock reproductive care",
      },
    ],
    featured: true,
  },
  {
    slug: "phostech-bolus",
    name: "Phostech Bolus",
    category: "veterinary-care",
    categoryName: "Veterinary Care",
    form: "Bolus",
    targetSpecies: ["Cattle", "Equine", "Sheep", "Goat"],
    shortDescription:
      "Combined phosphorus animal feed supplement bolus (5 x 4 Bolus pack) supporting skeletal and metabolic performance.",
    introduction:
      "Phostech Bolus is a combined phosphorus supplement packed in hygienic 5x4 bolus strips for cattle, equines, sheep, and goats.",
    compositionNote:
      "Combined phosphorus formulation; exact elemental phosphorus values supplied on pack insert.",
    packagingNote: "5 x 4 Bolus protective box.",
    usageGuidanceNote:
      "Administer orally per box instructions or veterinary recommendation.",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
    specifications: [
      { label: "Product Type", value: "Combined Phosphorus Bolus" },
      { label: "Dosage Form", value: "Bolus" },
      { label: "Pack Size", value: "5 x 4 Bolus" },
      { label: "Target Species", value: "Cattle, Equine, Sheep & Goat" },
    ],
    images: [
      {
        src: "/images/original/12-phostech-bolus-animal-feed-supplement-500x500.jpeg",
        alt: "Authgrow Herbals Phostech Bolus 5x4 box packaging",
        caption: "Original Phostech Bolus 5x4 pack",
        isOriginal: true,
      },
    ],
    featured: false,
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
