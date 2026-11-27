"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Store, Package, Phone } from "lucide-react";
import type { PublicWebsiteSettings } from "@/lib/data-service";

export function MobileBottomNav({
  settings,
}: {
  settings: PublicWebsiteSettings;
}) {
  const pathname = usePathname();

  if (!settings.showMobileBottomNav) return null;

  const whatsappDigits = settings.whatsappNumber.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${whatsappDigits}`;
  const telHref = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;
  const isProductsActive =
    pathname === "/products" || pathname?.startsWith("/products/");

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/98 backdrop-blur-md border-t border-[#D6DED5] shadow-[0_-8px_28px_-10px_rgba(18,61,43,0.16)] pb-[env(safe-area-inset-bottom)]"
    >
      {/* Balanced 5-column layout with official logo centered in column 3 */}
      <div className="grid grid-cols-5 items-center h-[62px] px-1">
        {/* 1. IndiaMART */}
        <a
          href={settings.indiamartUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="IndiaMART Storefront"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-[#C94C4C] active:scale-95 transition-transform"
        >
          <Store className="h-5 w-5" strokeWidth={2} />
          <span className="text-[10px] font-bold tracking-[0.01em] text-[#18231D]">
            IndiaMART
          </span>
        </a>

        {/* 2. Products */}
        <Link
          href="/products"
          aria-label="Browse Products"
          className={`flex flex-col items-center justify-center gap-0.5 py-1.5 active:scale-95 transition-transform ${
            isProductsActive ? "text-[#123D2B]" : "text-[#36945D]"
          }`}
        >
          <Package className="h-5 w-5" strokeWidth={2} />
          <span
            className={`text-[10px] tracking-[0.01em] ${
              isProductsActive
                ? "font-extrabold text-[#123D2B]"
                : "font-bold text-[#18231D]"
            }`}
          >
            Products
          </span>
        </Link>

        {/* 3. Exact Center Official Authgrow Herbals Logo */}
        <Link
          href="/"
          aria-label="Authgrow Herbals Home"
          className="flex flex-col items-center justify-center -mt-3.5"
        >
          <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-[#36945D] bg-white p-1 shadow-[0_4px_14px_rgba(18,61,43,0.2)]">
            <Image
              src="/images/authgrow-logo.jpg"
              alt="Authgrow Herbals Logo"
              fill
              sizes="48px"
              className="object-contain p-0.5"
            />
          </span>
          <span className="mt-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.06em] text-[#123D2B]">
            Home
          </span>
        </Link>

        {/* 4. WhatsApp */}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Chat"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-[#25D366] active:scale-95 transition-transform"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
            aria-hidden="true"
          >
            <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35a9.95 9.95 0 0 0 4.88 1.27h.01c5.52 0 9.99-4.47 9.99-9.99C22.03 6.47 17.55 2 12.03 2Zm5.82 14.15c-.25.7-1.44 1.34-2 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
          </svg>
          <span className="text-[10px] font-bold tracking-[0.01em] text-[#18231D]">
            WhatsApp
          </span>
        </a>

        {/* 5. Call */}
        <a
          href={telHref}
          aria-label={`Call ${settings.contactPhone}`}
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-[#4685A5] active:scale-95 transition-transform"
        >
          <Phone className="h-5 w-5" strokeWidth={2} />
          <span className="text-[10px] font-bold tracking-[0.01em] text-[#18231D]">
            Call
          </span>
        </a>
      </div>

      {/* Thin Gradient Bottom Border matching icon colors left-to-right */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, #C94C4C 0%, #36945D 25%, #123D2B 50%, #25D366 75%, #4685A5 100%)",
        }}
      />
    </nav>
  );
}
