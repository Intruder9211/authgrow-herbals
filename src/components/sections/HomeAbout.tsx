import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

export function HomeAbout() {
  return (
    <section className="relative overflow-hidden bg-[#EDF3EA] py-20 lg:py-28 border-b border-[#D6DED5]">
      <BotanicalBackground variant="light" position="both" />

      <div className="container-editorial relative">
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Portrait Farm Photography + Brand Heritage Strip */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] border border-[#BAC8BA] bg-white shadow-[0_18px_40px_-24px_rgba(18,61,43,0.22)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/about-farm.jpg"
                    alt="Clean modern dairy farm in Northern India with cattle feeding at golden hour"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="px-5 py-4 bg-white border-t border-[#E5EAE4] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-[6px] border border-[#D6DED5]">
                      <Image
                        src="/images/authgrow-logo.jpg"
                        alt="Authgrow Herbals Logo"
                        fill
                        sizes="36px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-bold text-[#123D2B]">
                        Founded {COMPANY.establishedYear}
                      </p>
                      <p className="text-[12.5px] font-medium text-[#39483F]">
                        {COMPANY.founder}
                      </p>
                    </div>
                  </div>
                  <span className="text-[13px] font-semibold text-[#39483F]">
                    {COMPANY.address.city}, {COMPANY.address.state}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Editorial Corporate Narrative */}
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="About Authgrow Herbals"
                title="Building a Healthier Future for Animal Nutrition."
              />

              <div className="mt-6 space-y-4 text-[16px] sm:text-[16.5px] leading-[1.72] text-[#2B3931]">
                <p>
                  Established in {COMPANY.establishedYear} under the leadership
                  of {COMPANY.founder}, {COMPANY.name} is an animal healthcare
                  and veterinary nutrition enterprise based in{" "}
                  {COMPANY.address.city}, {COMPANY.address.state}. We develop
                  botanical, mineral, and veterinary formulations supporting
                  dairy farmers, poultry producers, and livestock practitioners.
                </p>
                <p>
                  Our portfolio spans liquid calcium and herbal liver tonics for
                  cattle, poultry feed supplements, multi-vitamin mineral blends,
                  and targeted veterinary care solutions—designed around
                  consistent product integrity and practical farm utility.
                </p>
              </div>

              {/* High-Contrast Vision & Mission Cards */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-[12px] border border-[#BAC8BA] bg-white p-6 hover:border-[#36945D] transition-colors">
                  <div className="h-[2.5px] w-9 bg-[#D9AE55] mb-3.5" />
                  <h3 className="font-[family-name:var(--font-manrope)] text-[18px] font-bold text-[#123D2B]">
                    Our Vision
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#39483F]">
                    To be a dependable partner in animal health and nutrition,
                    supporting sustainable dairy and poultry productivity through
                    responsible formulations.
                  </p>
                </div>

                <div className="rounded-[12px] border border-[#BAC8BA] bg-white p-6 hover:border-[#36945D] transition-colors">
                  <div className="h-[2.5px] w-9 bg-[#36945D] mb-3.5" />
                  <h3 className="font-[family-name:var(--font-manrope)] text-[18px] font-bold text-[#123D2B]">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#39483F]">
                    To deliver reliable veterinary and nutritional products
                    backed by clear product information, consistent quality
                    discipline, and responsive customer support.
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-6 py-3.5 text-[15px] font-bold text-white hover:bg-[#174B35] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(18,61,43,0.4)] transition-all duration-200"
                >
                  Discover Our Story
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
