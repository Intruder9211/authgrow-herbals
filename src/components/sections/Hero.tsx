"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck, ExternalLink } from "lucide-react";
import { COMPANY } from "@/data/company";
import type { PublicWebsiteSettings } from "@/lib/data-service";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

export function Hero({ settings }: { settings: PublicWebsiteSettings }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative bg-[#FCFDF9] border-b border-[#E5EAE4] overflow-hidden">
      <BotanicalBackground variant="light" position="bottom-left" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block lg:w-[40%] bg-[#EDF3EA]/80 bg-botanical-grid border-l border-[#D6DED5]"
      />

      <div className="container-editorial relative py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-5"
          >
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="h-[2px] w-7 bg-[#D9AE55]" aria-hidden="true" />
              <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#174B35]">
                Veterinary &amp; Animal Nutrition
              </span>
            </div>

            <h1 className="type-h1 text-[#123D2B]">
              Growing Health.
              <br />
              Nurturing Life.
            </h1>

            <p className="mt-5 text-[16.5px] sm:text-[18px] leading-[1.68] text-[#39483F] max-w-lg">
              Dedicated to animal wellness through thoughtfully developed
              nutrition and veterinary solutions for dairy cattle, poultry, and
              livestock operations.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2 rounded-[7px] bg-[#36945D] px-6 py-3.5 text-[15px] font-bold text-white shadow-xs hover:bg-[#174B35] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-8px_rgba(18,61,43,0.45)] transition-all duration-200"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a
                href={settings.indiamartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[7px] border border-[#BAC8BA] bg-white px-6 py-3.5 text-[15px] font-bold text-[#123D2B] hover:border-[#123D2B] hover:bg-[#EDF3EA] transition-all duration-200"
              >
                Visit IndiaMART Store
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-[#D6DED5] flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13.5px] font-medium text-[#39483F]">
              <span className="inline-flex items-center gap-2 font-semibold text-[#123D2B]">
                <ShieldCheck className="h-4 w-4 text-[#36945D]" />
                ISO 9001:2015 Listed Quality Standard
              </span>
              <span aria-hidden="true" className="text-[#BAC8BA] hidden sm:inline">
                &bull;
              </span>
              <span>Est. {COMPANY.establishedYear}</span>
              <span aria-hidden="true" className="text-[#BAC8BA] hidden sm:inline">
                &bull;
              </span>
              <span>Saharanpur, India</span>
            </div>
          </motion.div>

          {/* Right Framed Photography + Original Product Inset */}
          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 xl:col-span-7 relative"
          >
            <div className="relative overflow-hidden rounded-[16px] border border-[#BAC8BA] bg-white shadow-[0_24px_50px_-24px_rgba(18,61,43,0.22)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/hero-cattle.jpg"
                  alt="Healthy dairy cattle grazing on lush green pasture at a modern farm in morning sunlight"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white px-6 py-4 border-t border-[#E5EAE4]">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[6px] border border-[#D6DED5] bg-white">
                    <Image
                      src="/images/authgrow-logo.jpg"
                      alt="Authgrow Herbals Emblem"
                      fill
                      sizes="40px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#174B35]">
                      {settings.siteName} Portfolio
                    </p>
                    <p className="text-[13.5px] font-medium text-[#39483F]">
                      Cattle Nutrition, Poultry Supplements &amp; Veterinary Care
                    </p>
                  </div>
                </div>
                <Link
                  href="/gallery"
                  className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#123D2B] hover:text-[#36945D] transition-colors shrink-0"
                >
                  Original Product Gallery
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="hidden xl:flex items-center gap-3.5 absolute -left-8 bottom-24 rounded-[12px] border border-[#BAC8BA] bg-white p-3 shadow-[0_16px_36px_-12px_rgba(18,61,43,0.22)] max-w-[270px]"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[8px] border border-[#E5EAE4] bg-white p-1">
                <Image
                  src="/images/original/06-oliv-veterinary-liver-tonic-500x500.jpeg"
                  alt="Authgrow Herbals Oliv Veterinary Liver Tonic"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#36945D]">
                  Original Product Range
                </p>
                <p className="mt-0.5 text-[13.5px] font-bold leading-snug text-[#18231D]">
                  Oliv, AG-Shakti, Hemolyte &amp; Respi-2
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
