export type GalleryCategory =
  | "All"
  | "Cattle & Veterinary"
  | "Poultry Range"
  | "Facility & Brand";

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, "All">;
  src: string;
  productSlug?: string;
  indiamartUrl: string;
}

export const ORIGINAL_GALLERY: GalleryItem[] = [
  {
    id: "oliv",
    title: "Oliv Veterinary Liver Tonic",
    subtitle: "Multi-size HDPE liquid bottles & jerrycans",
    category: "Cattle & Veterinary",
    src: "/images/original/06-oliv-veterinary-liver-tonic-500x500.jpeg",
    productSlug: "oliv-liver-tonic",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/veterinary-liver-tonic-25241833197.html",
  },
  {
    id: "ag-shakti",
    title: "AG-Shakti (1 Litre)",
    subtitle: "High Energy Nutrition Supplement for Cattle",
    category: "Cattle & Veterinary",
    src: "/images/original/13-product-jpeg-500x500.jpg",
    productSlug: "ag-shakti",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  },
  {
    id: "bhukad-ds",
    title: "Bhukad + DS Bolus",
    subtitle: "10x4 Digestive & Appetite Bolus Pack",
    category: "Cattle & Veterinary",
    src: "/images/original/05-bhukad-plus-ds-animal-feed-supplement-500x500.jpeg",
    productSlug: "bhukad-ds",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/bhukad-plus-ds-animal-feed-supplement-2855474468355.html",
  },
  {
    id: "auth-gel",
    title: "Auth-Gel Booster",
    subtitle: "Oral Calcium Gel Drench Bottles",
    category: "Cattle & Veterinary",
    src: "/images/original/10-product-jpeg-500x500.jpg",
    productSlug: "auth-gel-booster",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/animal-feed-supplement-23825830648.html",
  },
  {
    id: "ut-m",
    title: "UT-M (1 Litre)",
    subtitle: "Ecbolic Uterine Tonic for Livestock",
    category: "Cattle & Veterinary",
    src: "/images/original/11-1l-utm-uterine-tonic-500x500.jpeg",
    productSlug: "ut-m",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  },
  {
    id: "phostech",
    title: "Phostech Bolus",
    subtitle: "Combined Phosphorus 5x4 Bolus Box",
    category: "Cattle & Veterinary",
    src: "/images/original/12-phostech-bolus-animal-feed-supplement-500x500.jpeg",
    productSlug: "phostech-bolus",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  },
  {
    id: "livres",
    title: "Livres (500 ml)",
    subtitle: "Veterinary Liver Tonic",
    category: "Cattle & Veterinary",
    src: "/images/original/02-whatsapp-image-2024-12-18-at-5-16-00-pm-500x500.jpeg",
    productSlug: "livres-liver-tonic",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/500ml-veterinary-liver-tonic-2855474219891.html",
  },
  {
    id: "multi-plus-h",
    title: "Multi + H Liquid (100 ml)",
    subtitle: "Multivitamin Supplement for Livestock",
    category: "Cattle & Veterinary",
    src: "/images/original/01-multi-plus-h-animal-feed-supplement-500x500.jpeg",
    productSlug: "multi-plus-h",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/multi-plus-h-animal-feed-supplement-2855474353648.html",
  },
  {
    id: "o-vit",
    title: "O-Vit Mineral Mixture",
    subtitle: "Mineral Mixture with Multi-Vitamins & Amino Acids",
    category: "Cattle & Veterinary",
    src: "/images/original/03-o-vit-mineral-mixture-feed-supplement-500x500.jpeg",
    productSlug: "o-vit-mineral-mixture",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  },
  {
    id: "multimin-a",
    title: "Multimin-A Liquid (500 ml)",
    subtitle: "Multivitamin for Poultry & Livestock",
    category: "Poultry Range",
    src: "/images/original/08-500ml-multimin-a-veterinary-feed-supplement-500x500.jpeg",
    productSlug: "multimin-a",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/500ml-multimin-a-veterinary-feed-supplement-2855474293333.html",
  },
  {
    id: "hemolyte",
    title: "Hemolyte Liquid",
    subtitle: "Poultry Feed Supplement Bottle",
    category: "Poultry Range",
    src: "/images/original/04-product-jpeg-500x500.jpeg",
    productSlug: "hemolyte",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/hemolyte-poultry-feed-supplement-23313239633.html",
  },
  {
    id: "respi-2",
    title: "Respi-2 Powder & Liquid",
    subtitle: "Herbal Respiratory Feed Additive",
    category: "Poultry Range",
    src: "/images/original/45-respi-2-poultry-feed-supplement-500x500.jpeg",
    productSlug: "respi-2",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  },
  {
    id: "growup-2",
    title: "Growup-2 Powder & Liquid",
    subtitle: "Immunomodulator & Anti-Stressor Growth Promoter",
    category: "Poultry Range",
    src: "/images/original/15-growup-2-poultry-feed-supplement-500x500.jpeg",
    productSlug: "growup-2",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  },
  {
    id: "authkid",
    title: "Authkid Powder & Liquid",
    subtitle: "Herbal Growth Promoter Tonic with Diuretic Action",
    category: "Poultry Range",
    src: "/images/original/07-authkid-poultry-feed-supplement-500x500.jpg",
    productSlug: "authkid",
    indiamartUrl:
      "https://www.indiamart.com/proddetail/authkid-poultry-feed-supplement-22307378388.html",
  },
  {
    id: "authmin-b",
    title: "Authmin-B Mineral Tonic",
    subtitle: "Vitamin B-Complex, Methionine, Lysine & Choline",
    category: "Poultry Range",
    src: "/images/original/09-authmin-b-poultry-feed-supplement-500x500.jpeg",
    productSlug: "authmin-b",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  },
  {
    id: "authliv",
    title: "Authliv Liquid",
    subtitle: "Herbal Poultry Liver Tonic with Silymarin",
    category: "Poultry Range",
    src: "/images/original/14-authliv-veterinary-liver-tonic-500x500.jpg",
    productSlug: "authliv",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/",
  },
  {
    id: "facility-board",
    title: "Authgrow Herbals Facility Signboard",
    subtitle: "Kailashpur, Dehradun Road, Saharanpur (247001)",
    category: "Facility & Brand",
    src: "/images/original/17-100109196-board-1732954344113-1000x1000.jpg",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/profile.html",
  },
  {
    id: "bulk-drums",
    title: "Bulk Packaged Dispatch Drums",
    subtitle: "Ready trade dispatch inventory at Saharanpur unit",
    category: "Facility & Brand",
    src: "/images/original/16-100109196-location-1732954346463-1000x1000.jpg",
    indiamartUrl: "https://www.indiamart.com/authgrow-herbals/profile.html",
  },
];
