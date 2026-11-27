import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Handshake,
  PackageCheck,
  FileSpreadsheet,
  MapPin,
  ArrowRight,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react";
import { getCategories, getWebsiteSettings } from "@/lib/data-service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DistributorForm } from "@/components/forms/DistributorForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Become a Distributor | Business Partnerships",
  description:
    "Partner with Authgrow Herbals as a veterinary and animal nutrition dealer, stockist, or distributor. Submit your regional business enquiry.",
  alternates: { canonical: "/distributors" },
};

const PARTNER_REASONS = [
  {
    icon: PackageCheck,
    title: "Focused Livestock Portfolio",
    description:
      "Practical formulations covering both dairy cattle and commercial poultry segments—built for repeat farm demand.",
  },
  {
    icon: FileSpreadsheet,
    title: "Transparent Product Documentation",
    description:
      "Clear pack presentation and technical literature provided directly to support informed veterinary and retailer conversations.",
  },
  {
    icon: Handshake,
    title: "Collaborative Commercial Terms",
    description:
      "All territorial scope, supply schedules, and trade terms are discussed directly and confirmed transparently by our management team.",
  },
];

export default async function DistributorsPage() {
  const [settings, categories] = await Promise.all([
    getWebsiteSettings(),
    getCategories(false),
  ]);

  const telHref = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${settings.businessEmail}`;

  return (
    <>
      <section className="bg-[#123D2B] text-white py-16 lg:py-20">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="h-[2px] w-6 bg-[#E8B94F]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E8B94F]">
                Distribution &amp; Trade Partnerships
              </span>
            </div>
            <h1 className="type-h1 text-white">
              Grow Together With {settings.siteName}.
            </h1>
            <p className="mt-5 text-[16.5px] sm:text-[17.5px] leading-[1.68] text-[#EDF3EA] max-w-2xl">
              We collaborate with agricultural distributors, veterinary
              stockists, and animal nutrition retailers committed to reliable
              service for dairy and poultry farming communities.
            </p>
            <div className="mt-8">
              <a
                href="#distributor-form"
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#36945D] px-6 py-3.5 text-[15px] font-bold text-white hover:bg-[#E8B94F] hover:text-[#0D2C20] transition-colors"
              >
                Apply for Distribution Enquiry
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 border-b border-[#E5EAE4]">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Partnership Approach"
            title={`Why Partner With ${settings.siteName}.`}
            description="We focus on dependable supply relationships without overstated promises. Partnership availability and regional coverage are confirmed directly during evaluation."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNER_REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="rounded-[12px] border border-[#E5EAE4] bg-[#FCFDF9] p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#EDF3EA] text-[#174B35]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[19px] font-bold text-[#18231D]">
                    {reason.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#39483F]">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7F0] py-14 lg:py-16 border-b border-[#E5EAE4]">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
                Product Line Overview
              </span>
              <h2 className="mt-1.5 type-h3 text-[#18231D]">
                Core Categories Available for Trade Supply
              </h2>
            </div>
            <Link
              href="/products"
              className="text-[14px] font-bold text-[#123D2B] hover:text-[#36945D]"
            >
              Inspect Full Catalogue &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="rounded-[10px] border border-[#D6DED5] bg-white p-5 hover:border-[#36945D] transition-colors"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#36945D]">
                  {cat.shortLabel}
                </span>
                <h3 className="mt-1.5 font-[family-name:var(--font-manrope)] text-[17px] font-bold text-[#123D2B]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#39483F] leading-[1.55]">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="distributor-form" className="bg-[#FCFDF9] py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <SectionHeading
                eyebrow="Partnership Desk"
                title="Submit a Distributor Enquiry."
                description="Share your firm details and geographic coverage. Our corporate team will respond directly to discuss product availability."
              />

              <div className="rounded-[12px] border border-[#D6DED5] bg-white p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.09em] text-[#174B35]">
                      Corporate Office
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-[1.6] text-[#18231D]">
                      {settings.businessAddress}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[#E5EAE4] pt-3 space-y-2 text-[14px]">
                  <a
                    href={telHref}
                    className="flex items-center gap-2 font-bold text-[#123D2B] hover:text-[#36945D]"
                  >
                    <Phone className="h-4 w-4 text-[#36945D]" />
                    {settings.contactPhone}
                  </a>
                  <a
                    href={mailHref}
                    className="flex items-center gap-2 font-bold text-[#123D2B] hover:text-[#36945D]"
                  >
                    <Mail className="h-4 w-4 text-[#36945D]" />
                    {settings.businessEmail}
                  </a>
                  <a
                    href={settings.indiamartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 font-bold text-[#36945D] hover:text-[#123D2B]"
                  >
                    Visit Official IndiaMART Store
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-[12px] border border-[#D6DED5] bg-white p-6 sm:p-8 shadow-[0_10px_30px_-20px_rgba(18,61,43,0.16)]">
                <DistributorForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
