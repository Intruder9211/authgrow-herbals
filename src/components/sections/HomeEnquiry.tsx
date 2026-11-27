import React from "react";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import type { PublicWebsiteSettings } from "@/lib/data-service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

export function HomeEnquiry({
  settings,
  productOptions,
}: {
  settings: PublicWebsiteSettings;
  productOptions: { slug: string; name: string; categoryName: string }[];
}) {
  const telHref = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${settings.businessEmail}`;
  const whatsappHref = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, "")}`;

  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-[#F5F7F0] bg-botanical-grid py-20 lg:py-24 border-t border-[#E5EAE4]"
    >
      <BotanicalBackground variant="light" position="top-right" />

      <div className="container-editorial relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Context & Dynamic Contact */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get In Touch"
              title={`Connect With ${settings.siteName}.`}
              description="Request product technical sheets, submit bulk trade enquiries, or discuss regional distribution opportunities with our corporate team."
            />

            <div className="mt-8 space-y-5 border-t border-[#D6DED5] pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.09em] text-[#174B35]">
                    Manufacturing &amp; Corporate Base
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.65] font-medium text-[#18231D]">
                    {settings.businessAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.09em] text-[#174B35]">
                    Customer Care &amp; Trade Phone
                  </h3>
                  <a
                    href={telHref}
                    className="mt-1 inline-block text-[15px] font-bold text-[#123D2B] hover:text-[#36945D]"
                  >
                    {settings.contactPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.09em] text-[#174B35]">
                    Official Email
                  </h3>
                  <a
                    href={mailHref}
                    className="mt-1 inline-block text-[15px] font-bold text-[#123D2B] hover:text-[#36945D]"
                  >
                    {settings.businessEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.09em] text-[#174B35]">
                    Business Hours
                  </h3>
                  <p className="mt-1 text-[14.5px] font-medium text-[#39483F]">
                    {settings.businessHours}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={settings.indiamartUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-4 py-2.5 text-[13.5px] font-bold text-white hover:bg-[#174B35] transition-colors"
                >
                  IndiaMART Storefront
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[7px] border border-[#36945D] bg-white px-4 py-2.5 text-[13.5px] font-bold text-[#123D2B] hover:bg-[#EDF3EA] transition-colors"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            <div className="rounded-[12px] border border-[#BAC8BA] bg-white p-6 sm:p-8 shadow-[0_14px_34px_-18px_rgba(18,61,43,0.18)]">
              <div className="mb-6 pb-4 border-b border-[#E5EAE4]">
                <h3 className="font-[family-name:var(--font-manrope)] text-[21px] font-bold text-[#18231D]">
                  Corporate &amp; Product Enquiry Form
                </h3>
                <p className="mt-1 text-[14px] text-[#39483F]">
                  Fields marked with * are required. No pricing obligations.
                </p>
              </div>
              <EnquiryForm productOptions={productOptions} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
