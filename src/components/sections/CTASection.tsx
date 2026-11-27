import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { COMPANY } from "@/data/company";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

interface CTASectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  indiamartUrl?: string;
}

export function CTASection({
  eyebrow = "Business Partnerships",
  heading = "Grow Together With Authgrow Herbals.",
  description = "Interested in our products or exploring business opportunities? Connect with our team.",
  primaryCtaLabel = "Become a Distributor",
  primaryCtaHref = "/distributors",
  secondaryCtaLabel = "Contact Us",
  secondaryCtaHref = "/contact",
  indiamartUrl = COMPANY.indiamartUrl,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#123D2B] bg-botanical-grid-dark py-20 lg:py-24">
      <BotanicalBackground variant="dark" position="top-right" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/3 border-l border-[#1D523B]/70 bg-[#0D2C20]/45 hidden lg:block"
      />
      <div className="container-editorial relative">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3.5">
              <span className="h-[2px] w-7 bg-[#E8B94F]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#E8B94F]">
                {eyebrow}
              </span>
            </div>
            <h2 className="type-h2 text-white">{heading}</h2>
            <p className="mt-4 text-[16.5px] md:text-[17.5px] leading-[1.68] text-[#EDF3EA] max-w-xl">
              {description}
            </p>
            <div className="mt-5">
              <a
                href={indiamartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#E8B94F] hover:text-white underline underline-offset-4 transition-colors"
              >
                Explore Verified IndiaMART Trade Storefront
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <Link
              href={primaryCtaHref}
              className="group inline-flex items-center justify-center gap-2 rounded-[7px] bg-[#36945D] px-6 py-3.5 text-[15px] font-bold text-white shadow-sm hover:bg-[#E8B94F] hover:text-[#0D2C20] hover:-translate-y-0.5 transition-all duration-200"
            >
              {primaryCtaLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={secondaryCtaHref}
              className="inline-flex items-center justify-center rounded-[7px] border border-[#A8C3A9] px-6 py-3.5 text-[15px] font-bold text-white hover:bg-white hover:text-[#123D2B] transition-all duration-200"
            >
              {secondaryCtaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
