import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCentered = align === "center";

  const headingSizeClass =
    Tag === "h1" ? "type-h1" : Tag === "h2" ? "type-h2" : "type-h3";

  return (
    <div
      className={`${isCentered ? "mx-auto text-center max-w-2xl" : "max-w-2xl"} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 mb-3 ${
            isCentered ? "justify-center" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-[1.5px] w-6 ${
              isDark ? "bg-[#D9AE55]" : "bg-[#36945D]"
            }`}
          />
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
              isDark ? "text-[#D9AE55]" : "text-[#174B35]"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <Tag
        className={`${headingSizeClass} ${
          isDark ? "text-white" : "text-[#202C25]"
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-4 text-[15px] md:text-[17px] leading-[1.65] ${
            isDark ? "text-[#DDE8DF]" : "text-[#5E6C62]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
