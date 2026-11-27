import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, FileCheck2, MapPin, ClipboardCheck, ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { getWebsiteSettings } from "@/lib/data-service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quality Assurance & Standards",
  description:
    "Explore Authgrow Herbals' quality philosophy, ISO 9001:2015 listed quality management practices, and product documentation transparency.",
  alternates: { canonical: "/quality" },
};

const QUALITY_STANDARDS = [
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015 Quality Framework",
    description:
      "Authgrow Herbals is listed as an ISO 9001:2015 certified enterprise on its official business profiles, reflecting structured quality management across operations.",
  },
  {
    icon: ClipboardCheck,
    title: "Raw Material & Packaging Inspection",
    description:
      "Herbal extracts, mineral inputs, and HDPE / blister packaging materials are checked for cleanliness, seal integrity, and storage stability.",
  },
  {
    icon: FileCheck2,
    title: "Verified Information Discipline",
    description:
      "We do not publish unsubstantiated veterinary claims. Technical specifications and official pack inserts are issued directly by our team.",
  },
  {
    icon: MapPin,
    title: "Traceable Manufacturing Base",
    description: `Operations are anchored at our facility in ${COMPANY.address.city}, ${COMPANY.address.state}, supporting direct batch accountability and trade dispatch.`,
  },
];

export default async function QualityPage() {
  const settings = await getWebsiteSettings();
  return (
    <>
      <section className="bg-[#FCFDF9] border-b border-[#E5EAE4] py-14 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                as="h1"
                eyebrow="Quality & Compliance"
                title="Disciplined Quality Across Every Batch."
                description="Animal healthcare requires consistent formulation standards and honest product documentation. Our quality approach focuses on verifiable processes rather than overstated marketing."
              />
              <div className="mt-8">
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-[#174B35] transition-colors"
                >
                  Request Quality Documentation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[16px] border border-[#D6DED5]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/quality-lab.jpg"
                    alt="Clean botanical and veterinary quality testing bench with analytical balance and glassware"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E5EAE4]">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Quality Philosophy"
            title="Four Pillars of Quality Governance."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {QUALITY_STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-[#E5EAE4] bg-[#FCFDF9] p-7"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#EDF3EA] text-[#174B35]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#202C25]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-[#5E6C62]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications & Documentation Transparency */}
      <section className="bg-[#EDF3EA] py-16 lg:py-20">
        <div className="container-editorial">
          <div className="rounded-[12px] border border-[#BAC8BA] bg-white p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#36945D]">
                  Documentation &amp; Verification
                </span>
                <h2 className="mt-2 type-h3 text-[#123D2B]">
                  Verified Certifications &amp; Technical Sheets
                </h2>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5E6C62]">
                  We maintain strict editorial accuracy regarding certifications
                  and laboratory credentials. Formal copies of certificates and
                  product Technical Data Sheets (TDS) are shared directly with
                  verified institutional buyers and distributors.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {COMPANY.certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="rounded-[10px] border border-[#E5EAE4] bg-[#FCFDF9] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-bold text-[#202C25]">
                        {cert.name}
                      </h3>
                      <span className="rounded-[6px] bg-[#E5EFE4] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#174B35]">
                        Listed Standard
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#5E6C62]">
                      {cert.note}
                    </p>
                  </div>
                ))}

                <div className="rounded-[10px] border border-[#E5EAE4] bg-[#FCFDF9] p-5">
                  <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-bold text-[#202C25]">
                    Manufacturing &amp; Dispatch Location
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5E6C62]">
                    {settings.businessAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Quality Inquiries"
        heading="Request Technical Data Sheets or Certificate Copies"
        description="Contact our corporate team to receive official product literature and quality documentation for your veterinary or trade evaluation."
        primaryCtaLabel="Contact Our Team"
        primaryCtaHref="/contact#enquiry-form"
        secondaryCtaLabel="Browse Products"
        secondaryCtaHref="/products"
        indiamartUrl={settings.indiamartUrl}
      />
    </>
  );
}
