import React from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for browsing product information and submitting enquiries on the ${COMPANY.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="bg-[#FCFDF9] py-16 lg:py-20">
      <div className="container-editorial max-w-3xl">
        <SectionHeading
          as="h1"
          eyebrow="Corporate Terms"
          title="Terms & Conditions"
        />

        <div className="mt-8 space-y-6 text-[15.5px] leading-[1.75] text-[#5E6C62]">
          <p>
            By accessing the {COMPANY.legalName} corporate website, you agree to
            the following terms governing informational use and corporate
            enquiries.
          </p>

          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#202C25] mb-2">
              1. Informational Catalogue Purpose
            </h2>
            <p>
              This website serves as a corporate product catalogue and enquiry
              portal. Content is provided for general product discovery and
              business communication. It does not constitute an online retail
              storefront or binding offer of sale.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#202C25] mb-2">
              2. Veterinary &amp; Usage Guidance
            </h2>
            <p>
              All veterinary and animal nutrition products must be administered
              strictly in accordance with official printed product labels, pack
              inserts, or guidance from a qualified veterinary practitioner.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#202C25] mb-2">
              3. Commercial &amp; Distribution Terms
            </h2>
            <p>
              Submission of a distributor or trade enquiry does not establish a
              dealership or territorial appointment. All commercial agreements are
              governed by formal written confirmation from {COMPANY.legalName}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
