import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ExternalLink } from "lucide-react";
import { getWebsiteSettings } from "@/lib/data-service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OriginalGallery } from "@/components/sections/OriginalGallery";
import { CTASection } from "@/components/sections/CTASection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Product & Facility Gallery | Original Authgrow Herbals Assets",
  description:
    "Browse authentic packaging photos, bottles, boluses, and Saharanpur facility imagery of Authgrow Herbals.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const settings = await getWebsiteSettings();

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
            <span className="font-bold text-[#123D2B]">Gallery</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              as="h1"
              eyebrow="Verified Brand & Packaging Visuals"
              title="Original Product & Facility Gallery"
              description="Every product bottle, carton, sack, bolus box, and facility board displayed below comes directly from Authgrow Herbals' verified IndiaMART catalog."
            />
            <a
              href={settings.indiamartUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-5 py-3 text-[14.5px] font-bold text-white hover:bg-[#174B35] transition-colors shrink-0"
            >
              Open IndiaMART Storefront
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <OriginalGallery
        showHeading={false}
        indiamartUrl={settings.indiamartUrl}
      />

      <CTASection indiamartUrl={settings.indiamartUrl} />
    </>
  );
}
