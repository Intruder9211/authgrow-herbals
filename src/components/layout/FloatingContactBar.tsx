"use client";

import React from "react";
import { Mail, Phone } from "lucide-react";
import type { PublicWebsiteSettings } from "@/lib/data-service";

export function FloatingContactBar({
  settings,
}: {
  settings: PublicWebsiteSettings;
}) {
  if (!settings.showFloatingContact) return null;

  const whatsappDigits = settings.whatsappNumber.replace(/\D/g, "");
  const telHref = `tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`;
  const mailHref = `mailto:${settings.businessEmail}`;
  const whatsappHref = `https://wa.me/${whatsappDigits}`;

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed right-3.5 bottom-[86px] md:right-6 md:bottom-6 z-40 flex flex-col items-end gap-2.5"
    >
      {/* 1. WhatsApp */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_20px_-4px_rgba(37,211,102,0.55)] hover:bg-[#1EBE5D] hover:scale-105 transition-all duration-200 focus-visible:outline-[#123D2B]"
      >
        <span className="pointer-events-none hidden md:block absolute right-full mr-3 whitespace-nowrap rounded-[6px] bg-[#123D2B] px-2.5 py-1 text-[12px] font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
          WhatsApp Us
        </span>
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current"
          aria-hidden="true"
        >
          <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.34 5L2 22l5.15-1.35a9.95 9.95 0 0 0 4.88 1.27h.01c5.52 0 9.99-4.47 9.99-9.99C22.03 6.47 17.55 2 12.03 2Zm5.82 14.15c-.25.7-1.44 1.34-2 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
        </svg>
      </a>

      {/* 2. Email */}
      <a
        href={mailHref}
        aria-label={`Email ${settings.businessEmail}`}
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-[#4685A5] text-white shadow-[0_8px_20px_-4px_rgba(70,133,165,0.5)] hover:bg-[#356C89] hover:scale-105 transition-all duration-200"
      >
        <span className="pointer-events-none hidden md:block absolute right-full mr-3 whitespace-nowrap rounded-[6px] bg-[#123D2B] px-2.5 py-1 text-[12px] font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
          {settings.businessEmail}
        </span>
        <Mail className="h-5 w-5" strokeWidth={2} />
      </a>

      {/* 3. Phone / Call */}
      <a
        href={telHref}
        aria-label={`Call ${settings.contactPhone}`}
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-[#36945D] text-white shadow-[0_8px_20px_-4px_rgba(54,148,93,0.55)] hover:bg-[#174B35] hover:scale-105 transition-all duration-200"
      >
        <span className="pointer-events-none hidden md:block absolute right-full mr-3 whitespace-nowrap rounded-[6px] bg-[#123D2B] px-2.5 py-1 text-[12px] font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100">
          Call {settings.contactPhone}
        </span>
        <Phone className="h-5 w-5" strokeWidth={2} />
      </a>
    </div>
  );
}
