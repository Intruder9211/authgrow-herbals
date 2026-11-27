import React from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy governing corporate and product enquiries submitted on the ${COMPANY.name} website.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#FCFDF9] py-16 lg:py-20">
      <div className="container-editorial max-w-3xl">
        <SectionHeading
          as="h1"
          eyebrow="Legal & Data Governance"
          title="Privacy Policy"
        />

        <div className="mt-8 space-y-6 text-[15.5px] leading-[1.75] text-[#5E6C62]">
          <p>
            {COMPANY.legalName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
            &ldquo;the Company&rdquo;) respects the privacy of farmers,
            veterinary professionals, distributors, and visitors interacting
            with this corporate website.
          </p>

          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#202C25] mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit a product enquiry or distributor application form,
              we collect only the contact and business details you voluntarily
              provide—such as your name, business name, phone number, email
              address, location, and enquiry message.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#202C25] mb-2">
              2. How We Use Submitted Information
            </h2>
            <p>
              Submitted details are used solely to review and respond to your
              product information request, technical documentation enquiry, or
              distribution partnership application. We do not sell or rent
              enquiry data to third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#202C25] mb-2">
              3. Data Retention &amp; Contact
            </h2>
            <p>
              If you wish to update or request removal of enquiry details
              submitted to {COMPANY.name}, please submit a request via our{" "}
              <a
                href="/contact"
                className="font-semibold text-[#123D2B] underline"
              >
                Contact Page
              </a>{" "}
              or write to our registered office at {COMPANY.address.fullFormatted}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
