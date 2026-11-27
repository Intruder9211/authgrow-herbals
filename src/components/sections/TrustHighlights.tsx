import React from "react";
import { ShieldCheck, Sprout, Headphones, Handshake } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Quality Focus",
    description:
      "Structured manufacturing and batch consistency aligned with ISO 9001:2015 practices.",
  },
  {
    icon: Sprout,
    title: "Animal Nutrition",
    description:
      "Targeted formulations for dairy cattle, poultry flocks, and essential mineral balance.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Responsive product guidance and documentation support for farms and veterinarians.",
  },
  {
    icon: Handshake,
    title: "Business Partnerships",
    description:
      "Long-term supply relationships with agricultural dealers, retailers, and distributors.",
  },
];

export function TrustHighlights() {
  return (
    <section
      aria-label="Core Commitments"
      className="bg-white border-b border-[#E5EAE4]"
    >
      <div className="container-editorial py-9 lg:py-11">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#E5EAE4]">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group flex items-start gap-3.5 transition-colors ${
                  idx > 0 ? "lg:pl-7" : ""
                } ${idx < TRUST_ITEMS.length - 1 ? "lg:pr-7" : ""}`}
              >
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EDF3EA] text-[#174B35] group-hover:bg-[#123D2B] group-hover:text-white transition-colors duration-200">
                  <Icon className="h-[19px] w-[19px]" strokeWidth={1.85} />
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-manrope)] text-[16px] font-bold text-[#18231D]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[#39483F]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
