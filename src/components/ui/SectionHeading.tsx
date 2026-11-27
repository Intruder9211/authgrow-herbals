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
          className={`inline-flex items-center gap-2.5 mb-3.5 ${
            isCentered ? "justify-center" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-[2px] w-7 ${
              isDark ? "bg-[#E8B94F]" : "bg-[#36945D]"
            }`}
          />
          <span
            className={`text-[12px] font-bold uppercase tracking-[0.13em] ${
              isDark ? "text-[#E8B94F]" : "text-[#174B35]"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <Tag
        className={`${headingSizeClass} ${
          isDark ? "text-white" : "text-[#18231D]"
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-4 text-[16px] md:text-[17.5px] leading-[1.68] ${
            isDark ? "text-[#EDF3EA]" : "text-[#39483F]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
