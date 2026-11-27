"use client";

import React, { useState } from "react";
import Image from "next/image";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  isOriginal?: boolean;
}

export function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[16px] border border-[#D6DED5] bg-white shadow-xs">
        <div
          className={`relative aspect-square w-full ${
            current.isOriginal ? "p-6 bg-white" : "bg-[#F5F7F0]"
          }`}
        >
          <div className="relative h-full w-full">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className={current.isOriginal ? "object-contain" : "object-cover"}
            />
          </div>
        </div>
        <div className="border-t border-[#E5EAE4] bg-[#FCFDF9] px-4 py-3 text-[13px] font-medium text-[#39483F]">
          {current.caption}
        </div>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={img.src + idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1}: ${img.caption}`}
                aria-pressed={active}
                className={`relative aspect-square overflow-hidden rounded-[8px] border bg-white p-1 transition-all ${
                  active
                    ? "border-[#123D2B] ring-2 ring-[#36945D]/35"
                    : "border-[#D6DED5] opacity-75 hover:opacity-100"
                }`}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="120px"
                    className={img.isOriginal ? "object-contain" : "object-cover"}
                  />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
