import React from "react";
import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { getPublishedProducts, getWebsiteSettings } from "@/lib/data-service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us | Corporate & Product Enquiries",
  description:
    "Contact Authgrow Herbals in Saharanpur, Uttar Pradesh for veterinary and animal nutrition product enquiries and distributor partnerships.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, products] = await Promise.all([
    getWebsiteSettings(),
    getPublishedProducts(),
  ]);

  const productOptions = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    categoryName: p.categoryName,
  }));

  const { lat, lng } = COMPANY.address.coordinates;
  const mapQuery = encodeURIComponent(settings.businessAddress);
  const telHref = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${settings.businessEmail}`;
  const whatsappHref = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, "")}`;

  return (
    <>
      <section className="bg-[#EDF3EA] border-b border-[#D6DED5] py-14 lg:py-16">
        <div className="container-editorial">
          <SectionHeading
            as="h1"
            eyebrow={`Contact ${settings.siteName}`}
            title="Connect With Our Team."
            description="Reach out for product information, veterinary formulation documentation, bulk supply enquiries, or distribution discussions."
          />
        </div>
      </section>

      <section className="bg-[#FCFDF9] py-16 lg:py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[12px] border border-[#BAC8BA] bg-white p-6 space-y-5">
                <h2 className="font-[family-name:var(--font-manrope)] text-[21px] font-bold text-[#123D2B]">
                  Corporate &amp; Facility Details
                </h2>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#39483F]">
                      Registered Location
                    </p>
                    <address className="not-italic mt-1 text-[15px] font-medium leading-[1.6] text-[#18231D]">
                      {settings.businessAddress}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#E5EAE4]">
                  <Phone className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#39483F]">
                      Official Telephone
                    </p>
                    <a
                      href={telHref}
                      className="mt-1 inline-block text-[15.5px] font-bold text-[#123D2B] hover:text-[#36945D]"
                    >
                      {settings.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#E5EAE4]">
                  <Mail className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#39483F]">
                      Official Business Email
                    </p>
                    <a
                      href={mailHref}
                      className="mt-1 inline-block text-[15px] font-bold text-[#123D2B] hover:text-[#36945D] break-all"
                    >
                      {settings.businessEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#E5EAE4]">
                  <Clock className="h-5 w-5 text-[#36945D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.09em] text-[#39483F]">
                      Business Hours &amp; GSTIN
                    </p>
                    <p className="mt-1 text-[14.5px] font-medium text-[#18231D]">
                      {settings.businessHours}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium text-[#39483F]">
                      GSTIN: {settings.gstin}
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
                    <MessageSquare className="h-4 w-4 text-[#36945D]" />
                    WhatsApp Chat
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-[12px] border border-[#BAC8BA] bg-white">
                <div className="px-5 py-3.5 border-b border-[#E5EAE4] flex items-center justify-between">
                  <span className="text-[13.5px] font-bold text-[#123D2B]">
                    Saharanpur Location Reference
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-bold text-[#36945D] hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
                <div className="aspect-[16/10] w-full bg-[#EDF3EA]">
                  <iframe
                    title="Authgrow Herbals Saharanpur Map"
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                      lng - 0.04
                    }%2C${lat - 0.03}%2C${lng + 0.04}%2C${
                      lat + 0.03
                    }&layer=mapnik&marker=${lat}%2C${lng}`}
                    className="h-full w-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div id="enquiry-form" className="lg:col-span-7">
              <div className="rounded-[12px] border border-[#BAC8BA] bg-white p-6 sm:p-8 shadow-[0_10px_30px_-20px_rgba(18,61,43,0.16)]">
                <div className="mb-6 pb-4 border-b border-[#E5EAE4]">
                  <h2 className="font-[family-name:var(--font-manrope)] text-[22px] font-bold text-[#18231D]">
                    Send an Enquiry
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#39483F]">
                    Complete the form below and our team will respond to your
                    product or partnership request.
                  </p>
                </div>
                <EnquiryForm productOptions={productOptions} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
