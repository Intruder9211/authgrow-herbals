import React from "react";
import { Hero } from "@/components/sections/Hero";
import { TrustHighlights } from "@/components/sections/TrustHighlights";
import { HomeCategories } from "@/components/sections/HomeCategories";
import { HomeFeaturedProducts } from "@/components/sections/HomeFeaturedProducts";
import { HomeAbout } from "@/components/sections/HomeAbout";
import { HomeWhyChoose } from "@/components/sections/HomeWhyChoose";
import { HomeQuality } from "@/components/sections/HomeQuality";
import { OriginalGallery } from "@/components/sections/OriginalGallery";
import { CTASection } from "@/components/sections/CTASection";
import { HomeEnquiry } from "@/components/sections/HomeEnquiry";
import {
  getCategories,
  getPublishedProducts,
  getWebsiteSettings,
} from "@/lib/data-service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, categories, products] = await Promise.all([
    getWebsiteSettings(),
    getCategories(true),
    getPublishedProducts(),
  ]);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);
  const displayFeatured =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);
  const productOptions = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    categoryName: p.categoryName,
  }));

  return (
    <>
      <Hero settings={settings} />
      <TrustHighlights />
      <HomeCategories categories={categories} />
      <HomeFeaturedProducts
        products={displayFeatured}
        totalCount={products.length}
      />
      <HomeAbout />
      <HomeWhyChoose />
      <HomeQuality />
      <OriginalGallery initialLimit={8} indiamartUrl={settings.indiamartUrl} />
      <CTASection indiamartUrl={settings.indiamartUrl} />
      <HomeEnquiry settings={settings} productOptions={productOptions} />
    </>
  );
}
