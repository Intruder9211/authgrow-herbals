import React from "react";
import Link from "next/link";
import { MapPin, ShieldCheck, ArrowUpRight, Mail, Phone } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { COMPANY } from "@/data/company";
import type { PublicCategory, PublicWebsiteSettings } from "@/lib/data-service";

export function Footer({
  settings,
  categories,
}: {
  settings: PublicWebsiteSettings;
  categories: PublicCategory[];
}) {
  const currentYear = new Date().getFullYear();
  const telHref = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${settings.businessEmail}`;

  return (
    <footer className="bg-[#0D2C20] text-[#F2F7F3] border-t border-[#174B35]">
      <div className="container-editorial pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-[#1D4E39]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block rounded-[6px]">
              <BrandMark variant="light" showTagline size="lg" />
            </Link>
            <p className="text-[15px] leading-[1.7] text-[#E8F1EB] max-w-sm">
              Established in {COMPANY.establishedYear}, {settings.siteName}{" "}
              develops veterinary and animal nutrition formulations supporting
              cattle, poultry, and livestock wellness across dairy and
              agricultural operations.
            </p>
            <div className="inline-flex items-center gap-2.5 rounded-[7px] border border-[#2B664B] bg-[#123D2B] px-3.5 py-2 text-[13px] font-medium text-white">
              <ShieldCheck className="h-4 w-4 text-[#E8B94F] shrink-0" />
              <span>ISO 9001:2015 · GSTIN: {settings.gstin}</span>
            </div>
          </div>

          {/* Quick Links (Public routes only — never expose /admin) */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-manrope)] text-[13px] font-bold uppercase tracking-[0.12em] text-[#E8B94F] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-[14.5px] font-medium">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Product Catalogue", href: "/products" },
                { label: "Quality Assurance", href: "/quality" },
                { label: "Become a Distributor", href: "/distributors" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#F2F7F3] hover:text-[#E8B94F] hover:translate-x-0.5 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-manrope)] text-[13px] font-bold uppercase tracking-[0.12em] text-[#E8B94F] mb-4">
              Product Categories
            </h3>
            <ul className="space-y-3 text-[14.5px] font-medium">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className="text-[#F2F7F3] hover:text-[#E8B94F] hover:translate-x-0.5 inline-block transition-all duration-200"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dynamic Contact & Storefront */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-[family-name:var(--font-manrope)] text-[13px] font-bold uppercase tracking-[0.12em] text-[#E8B94F]">
              Contact &amp; Storefront
            </h3>

            <div className="flex items-start gap-2.5 text-[14.5px] text-[#F2F7F3]">
              <MapPin className="h-4 w-4 text-[#E8B94F] mt-1 shrink-0" />
              <address className="not-italic leading-[1.6]">
                {settings.businessAddress}
              </address>
            </div>

            <div className="space-y-2 text-[14.5px]">
              <a
                href={telHref}
                className="flex items-center gap-2.5 font-semibold text-white hover:text-[#E8B94F] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#5C9B6D] shrink-0" />
                {settings.contactPhone}
              </a>
              <a
                href={mailHref}
                className="flex items-center gap-2.5 font-semibold text-white hover:text-[#E8B94F] transition-colors break-all"
              >
                <Mail className="h-4 w-4 text-[#5C9B6D] shrink-0" />
                {settings.businessEmail}
              </a>
            </div>

            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href={settings.indiamartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#2B664B] bg-[#123D2B] px-3 py-1.5 text-[12.5px] font-semibold text-white hover:border-[#E8B94F] hover:text-[#E8B94F] transition-colors"
              >
                IndiaMART Storefront
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#2B664B] bg-[#123D2B] px-3 py-1.5 text-[12.5px] font-semibold text-white hover:border-[#25D366] hover:text-[#25D366] transition-colors"
              >
                WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13.5px] text-[#E8F1EB]">
          <p>
            &copy; {currentYear} {settings.siteName}. All rights reserved.
          </p>
          <p className="text-[#DDE8DF]">
            Built with ❤️ by{" "}
            <a
              href="https://clownbros.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#E8B94F] hover:underline"
            >
              clownbros
            </a>
          </p>
          <div className="flex items-center gap-6 font-medium">
            <Link
              href="/privacy-policy"
              className="hover:text-[#E8B94F] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#E8B94F] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
