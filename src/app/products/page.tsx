import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";
import { ProductGridSkeleton } from "@/components/products/ProductGrid";
import { CTASection } from "@/components/sections/CTASection";
import {
  getCategories,
  getPublishedProducts,
  getWebsiteSettings,
} from "@/lib/data-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Products | Animal Nutrition & Veterinary Catalogue",
  description:
    "Explore Authgrow Herbals' range of cattle nutrition, poultry feed supplements, mineral blends, and veterinary care formulations.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const [products, categories, settings] = await Promise.all([
    getPublishedProducts(),
    getCategories(true),
    getWebsiteSettings(),
  ]);

  return (
    <>
      <section className="bg-[#EDF3EA] border-b border-[#D6DED5] py-12 lg:py-16">
        <div className="container-editorial">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13px] font-medium text-[#39483F] mb-6"
          >
            <Link href="/" className="hover:text-[#123D2B] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-bold text-[#123D2B]">Products</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              as="h1"
              eyebrow="Corporate Product Catalogue"
              title="Our Products"
              description="Explore our range of animal nutrition and veterinary solutions. All product pages are structured for direct technical and trade enquiries."
            />
            <div className="rounded-[8px] border border-[#BAC8BA] bg-white/85 px-4 py-3 text-[13.5px] text-[#39483F] max-w-sm">
              <strong className="font-bold text-[#123D2B]">
                Trade &amp; Enquiry Catalogue:
              </strong>{" "}
              Pricing and regional pack configurations are provided directly
              upon business enquiry.
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FCFDF9] py-14 lg:py-20">
        <div className="container-editorial">
          <Suspense fallback={<ProductGridSkeleton count={6} />}>
            <ProductCatalogueClient
              products={products}
              categories={categories}
            />
          </Suspense>
        </div>
      </section>

      <CTASection
        heading="Need Bulk Supply or Technical Product Dossiers?"
        description="Connect with Authgrow Herbals for product specifications, trade enquiries, and distributor partnerships."
        indiamartUrl={settings.indiamartUrl}
      />
    </>
  );
}
