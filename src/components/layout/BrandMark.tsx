import React from "react";
import Image from "next/image";

interface BrandMarkProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  size?: "md" | "lg";
}

export function BrandMark({
  variant = "dark",
  showTagline = false,
  size = "md",
}: BrandMarkProps) {
  const isLight = variant === "light";
  const boxDim = size === "lg" ? "h-14 w-14" : "h-11 w-11";

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      {/* Official Authgrow Herbals Logo Image */}
      <span
        className={`relative flex ${boxDim} shrink-0 items-center justify-center overflow-hidden rounded-[8px] border bg-white p-0.5 transition-transform duration-200 group-hover:scale-[1.03] ${
          isLight ? "border-[#D9AE55]/70 shadow-sm" : "border-[#D6DED5] shadow-xs"
        }`}
      >
        <Image
          src="/images/authgrow-logo.jpg"
          alt="Authgrow Herbals Official Logo"
          fill
          priority
          sizes="56px"
          className="object-contain p-0.5"
        />
      </span>

      <div className="flex flex-col leading-none">
        <span
          className={`font-[family-name:var(--font-manrope)] text-[17px] sm:text-[18px] font-extrabold tracking-[-0.02em] transition-colors ${
            isLight ? "text-white" : "text-[#123D2B]"
          }`}
        >
          AUTHGROW{" "}
          <span
            className={`font-bold ${
              isLight ? "text-[#D9AE55]" : "text-[#36945D]"
            }`}
          >
            HERBALS
          </span>
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${
              isLight ? "text-[#DDE8DF]" : "text-[#39483F]"
            }`}
          >
            Growing Health. Nurturing Life.
          </span>
        ) : (
          <span
            className={`mt-1 text-[10.5px] font-semibold uppercase tracking-[0.11em] ${
              isLight ? "text-[#DDE8DF]" : "text-[#39483F]"
            }`}
          >
            Animal &amp; Feed Supplement Manufacture
          </span>
        )}
      </div>
    </div>
  );
}
