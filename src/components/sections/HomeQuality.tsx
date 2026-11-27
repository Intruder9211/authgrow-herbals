import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, FileCheck2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

export function HomeQuality() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <BotanicalBackground variant="light" position="bottom-left" />

      <div className="container-editorial relative">
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Laboratory Photography */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="overflow-hidden rounded-[16px] border border-[#BAC8BA] bg-[#F5F7F0] shadow-[0_18px_40px_-24px_rgba(18,61,43,0.18)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/quality-lab.jpg"
                    alt="Botanical and veterinary quality inspection bench with glassware and analytical balance"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="px-6 py-4 bg-[#F5F7F0] border-t border-[#E5EAE4] text-[13.5px] font-medium text-[#39483F]">
                  Quality inspection and botanical preparation environment
                  focused on batch uniformity and clean packaging integrity.
                </div>
              </div>
            </div>

            {/* Right Clinical Quality Content */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <SectionHeading
                eyebrow="Quality & Transparency"
                title="Responsible Formulation Standards You Can Verify."
                description="Veterinary nutrition demands discipline. We prioritize clean manufacturing practices, accurate product documentation, and transparent specifications."
              />

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4 rounded-[12px] border border-[#D6DED5] bg-[#FCFDF9] p-5 hover:border-[#36945D] transition-colors">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EDF3EA] text-[#174B35]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-bold text-[#18231D]">
                      ISO 9001:2015 Quality System
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#39483F]">
                      Authgrow Herbals maintains an ISO 9001:2015 listed quality
                      management framework governing production consistency and
                      handling procedures.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-[12px] border border-[#D6DED5] bg-[#FCFDF9] p-5 hover:border-[#36945D] transition-colors">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#EDF3EA] text-[#174B35]">
                    <FileCheck2 className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-manrope)] text-[17px] font-bold text-[#18231D]">
                      Information Transparency
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#39483F]">
                      We publish only verified product information online. Full
                      technical data sheets and approved usage instructions are
                      supplied directly with official documentation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/quality"
                  className="group inline-flex items-center gap-2 rounded-[7px] border border-[#123D2B] bg-white px-5 py-3 text-[14.5px] font-bold text-[#123D2B] hover:bg-[#123D2B] hover:text-white transition-all duration-200"
                >
                  Read Our Quality Philosophy
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
