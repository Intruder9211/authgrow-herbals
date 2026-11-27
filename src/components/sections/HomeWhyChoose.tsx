import React from "react";
import {
  CheckCircle2,
  Leaf,
  Users,
  Briefcase,
  FileText,
  TrendingUp,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

const PILLARS = [
  {
    number: "01",
    icon: CheckCircle2,
    title: "Product Quality",
    description:
      "Every formulation is produced with disciplined raw-material inspection and batch-level attention to consistency.",
  },
  {
    number: "02",
    icon: Leaf,
    title: "Nutrition-Focused Solutions",
    description:
      "Developed specifically for dairy cattle, buffaloes, and poultry to support everyday nutritional and metabolic needs.",
  },
  {
    number: "03",
    icon: Users,
    title: "Customer Relationships",
    description:
      "Direct engagement with farmers, farm managers, and veterinary practitioners to understand practical field requirements.",
  },
  {
    number: "04",
    icon: Briefcase,
    title: "Business Partnerships",
    description:
      "Transparent wholesale and distribution cooperation built for veterinary dealers and regional agricultural networks.",
  },
  {
    number: "05",
    icon: FileText,
    title: "Product Information",
    description:
      "Clear presentation of dosage forms, target species, packaging formats, and technical documentation upon request.",
  },
  {
    number: "06",
    icon: TrendingUp,
    title: "Continuous Improvement",
    description:
      "Ongoing refinement of formulation stability, packaging durability, and supply responsiveness across livestock segments.",
  },
];

export function HomeWhyChoose() {
  return (
    <section className="relative overflow-x-clip bg-[#FCFDF9] bg-botanical-grid py-20 lg:py-24 border-b border-[#E5EAE4]">
      <BotanicalBackground variant="light" position="top-right" />

      <div className="container-editorial relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Why Choose Authgrow"
              title="Built on Consistency, Clarity, and Purpose."
              description="Our approach pairs veterinary nutrition expertise with straightforward commercial reliability—without overstated claims."
            />
          </div>

          {/* Right Interactive Ledger */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <MotionReveal key={item.number} delay={idx * 0.04}>
                    <div className="group h-full rounded-[10px] border-t-2 border-t-[#123D2B] border-x border-b border-x-[#E5EAE4] border-b-[#E5EAE4] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-x-[#36945D] hover:border-b-[#36945D] hover:border-t-[#36945D] hover:shadow-[0_14px_28px_-14px_rgba(18,61,43,0.16)]">
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="font-[family-name:var(--font-manrope)] text-[13px] font-extrabold tracking-[0.12em] text-[#D9AE55]">
                          {item.number}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-[7px] bg-[#EDF3EA] text-[#174B35] group-hover:bg-[#123D2B] group-hover:text-white transition-colors duration-200">
                          <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                        </span>
                      </div>
                      <h3 className="font-[family-name:var(--font-manrope)] text-[19px] font-bold text-[#18231D]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#39483F]">
                        {item.description}
                      </p>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
