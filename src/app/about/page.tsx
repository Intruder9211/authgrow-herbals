import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Sprout, Users, Layers } from "lucide-react";
import { COMPANY } from "@/data/company";
import { getCategories, getWebsiteSettings } from "@/lib/data-service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us | Our Story, Vision & Mission",
  description:
    "Learn about Authgrow Herbals, established in 2006 in Saharanpur, India—developing cattle, poultry, mineral, and veterinary nutrition solutions.",
  alternates: { canonical: "/about" },
};

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Integrity in Formulation",
    description:
      "We stand behind transparent product specifications and responsible claims grounded in actual formulation standards.",
  },
  {
    icon: Sprout,
    title: "Botanical & Nutritional Balance",
    description:
      "Combining traditional herbal principles with practical mineral and vitamin supplementation for farm animals.",
  },
  {
    icon: Users,
    title: "Farmer & Practitioner Focus",
    description:
      "Designing products that address day-to-day operational priorities on dairy farms, poultry sheds, and clinics.",
  },
  {
    icon: Layers,
    title: "Dependable Supply Discipline",
    description:
      "Maintaining clear communication and consistent availability with dealers, wholesalers, and distribution partners.",
  },
];

export default async function AboutPage() {
  const [categories, settings] = await Promise.all([
    getCategories(false),
    getWebsiteSettings(),
  ]);

  return (
    <>
      {/* Hero Intro */}
      <section className="bg-[#FCFDF9] border-b border-[#E5EAE4] py-14 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                as="h1"
                eyebrow={`About ${COMPANY.name}`}
                title="Dedicated to Animal Wellness Since 2006."
                description={`Founded by ${COMPANY.founder} in ${COMPANY.address.city}, ${COMPANY.address.state}, ${COMPANY.name} develops veterinary medicines, cattle nutrition, and poultry feed supplements built around reliability and trust.`}
              />
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#36945D] px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-[#174B35] transition-colors"
                >
                  Explore Product Range
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/quality"
                  className="inline-flex items-center rounded-[7px] border border-[#BAC8BA] bg-white px-6 py-3 text-[14.5px] font-semibold text-[#123D2B] hover:border-[#123D2B] transition-colors"
                >
                  View Quality Standards
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[16px] border border-[#D6DED5]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/hero-cattle.jpg"
                    alt="Dairy cattle grazing in sunlit agricultural pasture"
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

      {/* Our Story & Company Overview */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E5EAE4]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] border border-[#D6DED5]">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/images/about-farm.jpg"
                    alt="Modern Northern Indian dairy barn and livestock operation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Our Story"
                title="Rooted in Practical Animal Healthcare."
              />
              <div className="space-y-4 text-[16px] leading-[1.72] text-[#5E6C62]">
                <p>
                  Since its establishment in {COMPANY.establishedYear}, Authgrow
                  Herbals has operated from Saharanpur, Uttar Pradesh—an
                  important agricultural and dairy belt of Northern India. Our
                  work began with a clear goal: providing dairy farmers,
                  poultry growers, and veterinary professionals with practical,
                  dependable nutritional and herbal formulations.
                </p>
                <p>
                  Over nearly two decades of operation, we have built a focused
                  catalogue covering liver tonics, liquid calcium, uterine
                  care, vitamin-mineral blends, and poultry feed supplements.
                  Rather than pursuing fleeting trends, we prioritize steady
                  quality discipline, accessible product information, and
                  long-term partnerships with wholesale and veterinary trade
                  networks.
                </p>
              </div>

              {/* Vision & Mission */}
              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[#E5EAE4]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D9AE55]">
                    Vision
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#123D2B]">
                    Sustainable Livestock Health
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5E6C62]">
                    To serve as a trusted corporate name in veterinary nutrition,
                    helping agricultural communities maintain healthier herds and
                    resilient poultry operations.
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#36945D]">
                    Mission
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#123D2B]">
                    Quality &amp; Accessibility
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5E6C62]">
                    To formulate and supply consistent animal healthcare
                    solutions supported by ISO 9001:2015 listed quality systems
                    and transparent technical documentation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#EDF3EA] py-16 lg:py-24 border-b border-[#D6DED5]">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Core Values"
            title="Principles Guiding Every Formulation."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-[12px] border border-[#D6DED5] bg-white p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#EDF3EA] text-[#174B35]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-manrope)] text-[18px] font-bold text-[#202C25]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#5E6C62]">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Portfolio Overview & Commitment */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Product Portfolio"
                title="Four Focused Nutritional Pillars."
                description="Our formulations are organized to serve specific species and clinical priorities cleanly—without unnecessary complexity."
              />
              <div className="mt-6 rounded-[12px] border border-[#E5EAE4] bg-[#FCFDF9] p-6">
                <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-bold text-[#123D2B]">
                  Our Commitment to Customers
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5E6C62]">
                  Whether supporting an independent dairy farm, a commercial
                  poultry house, or a veterinary distributor, we commit to
                  honest product information, responsive inquiry handling, and
                  dependable supply continuity.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E5EAE4] border-t border-b border-[#E5EAE4]">
              {categories.map((cat) => (
                <div
                  key={cat.slug}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#36945D]">
                      {cat.targetAudience}
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--font-manrope)] text-[19px] font-bold text-[#202C25]">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#5E6C62] max-w-xl">
                      {cat.editorialFocus}
                    </p>
                  </div>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#123D2B] hover:text-[#36945D] shrink-0"
                  >
                    Explore
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection indiamartUrl={settings.indiamartUrl} />
    </>
  );
}
