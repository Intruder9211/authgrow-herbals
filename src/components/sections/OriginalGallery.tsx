"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import { ORIGINAL_GALLERY, GalleryCategory } from "@/data/gallery";
import { COMPANY } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

const GALLERY_TABS: GalleryCategory[] = [
  "All",
  "Cattle & Veterinary",
  "Poultry Range",
  "Facility & Brand",
];

interface OriginalGalleryProps {
  showHeading?: boolean;
  initialLimit?: number;
  indiamartUrl?: string;
}

export function OriginalGallery({
  showHeading = true,
  initialLimit,
  indiamartUrl = COMPANY.indiamartUrl,
}: OriginalGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items =
    activeTab === "All"
      ? ORIGINAL_GALLERY
      : ORIGINAL_GALLERY.filter((item) => item.category === activeTab);

  const visibleItems = initialLimit ? items.slice(0, initialLimit) : items;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#F5F7F0] bg-botanical-grid py-20 lg:py-24 border-t border-b border-[#E5EAE4]"
    >
      <BotanicalBackground variant="light" position="both" />

      <div className="container-editorial relative">
        {showHeading && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Original Product & Facility Gallery"
              title="Authentic Packaging & Brand Archive."
              description="Original product packs, cartons, bottles, and facility visuals sourced directly from Authgrow Herbals' verified IndiaMART catalog."
            />
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={indiamartUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174B35] transition-colors"
              >
                Visit IndiaMART Catalog
                <ExternalLink className="h-4 w-4" />
              </a>
              {initialLimit && (
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#123D2B] bg-white px-5 py-2.5 text-[14px] font-bold text-[#123D2B] hover:bg-[#EDF3EA] transition-colors"
                >
                  Open Full Gallery ({ORIGINAL_GALLERY.length})
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center gap-2.5 mb-8"
        >
          {GALLERY_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab);
                  setLightboxIndex(null);
                }}
                className={`rounded-[7px] px-4 py-2 text-[13.5px] font-bold transition-all duration-200 ${
                  active
                    ? "bg-[#123D2B] text-white shadow-xs"
                    : "border border-[#BAC8BA] bg-white text-[#18231D] hover:border-[#36945D] hover:bg-[#EDF3EA]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item, idx) => (
            <div
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-[#D6DED5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#36945D] hover:shadow-[0_16px_32px_-14px_rgba(18,61,43,0.18)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Zoom image: ${item.title}`}
                className="relative aspect-square w-full overflow-hidden bg-white p-4 border-b border-[#E5EAE4] text-left cursor-zoom-in"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={item.src}
                    alt={`${item.title} — ${item.subtitle}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`${
                      item.category === "Facility & Brand"
                        ? "object-cover rounded-[8px]"
                        : "object-contain"
                    } transition-transform duration-500 group-hover:scale-[1.05]`}
                  />
                </div>
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#D6DED5] bg-white/95 text-[#123D2B] opacity-85 group-hover:opacity-100 group-hover:bg-[#123D2B] group-hover:text-white transition-all">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-4 bg-[#FCFDF9]">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#36945D]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-manrope)] text-[16px] font-bold text-[#18231D]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#39483F]">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5EAE4] flex items-center justify-between gap-2 text-[12.5px] font-bold">
                  {item.productSlug ? (
                    <Link
                      href={`/products/${item.productSlug}`}
                      className="text-[#123D2B] hover:text-[#36945D] transition-colors"
                    >
                      Product Details &rarr;
                    </Link>
                  ) : (
                    <span className="text-[#54645B]">Verified Photo</span>
                  )}
                  <a
                    href={item.indiamartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#36945D] hover:text-[#123D2B] transition-colors"
                  >
                    IndiaMART
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0D2C20]/85 backdrop-blur-xs p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[16px] border border-[#2B664B] bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#123D2B] text-white hover:bg-[#36945D] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] w-full bg-white p-6">
                <Image
                  src={activeItem.src}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-contain p-4"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + visibleItems.length) %
                            visibleItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#D6DED5] bg-white/95 text-[#123D2B] hover:bg-[#123D2B] hover:text-white transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % visibleItems.length
                        )
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#D6DED5] bg-white/95 text-[#123D2B] hover:bg-[#123D2B] hover:text-white transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E5EAE4] bg-[#FCFDF9] px-6 py-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.11em] text-[#36945D]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-[family-name:var(--font-manrope)] text-[19px] font-bold text-[#18231D]">
                    {activeItem.title}
                  </h3>
                  <p className="text-[14px] text-[#39483F]">
                    {activeItem.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {activeItem.productSlug && (
                    <Link
                      href={`/products/${activeItem.productSlug}`}
                      className="rounded-[7px] bg-[#36945D] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#123D2B] transition-colors"
                    >
                      View Product
                    </Link>
                  )}
                  <a
                    href={activeItem.indiamartUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#123D2B] bg-white px-4 py-2 text-[13.5px] font-bold text-[#123D2B] hover:bg-[#EDF3EA] transition-colors"
                  >
                    IndiaMART
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
