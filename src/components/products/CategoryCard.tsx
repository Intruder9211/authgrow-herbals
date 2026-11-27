import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { PublicCategory } from "@/lib/data-service";

interface CategoryCardProps {
  category: PublicCategory;
  variant?: "wide" | "standard";
}

export function CategoryCard({
  category,
  variant = "standard",
}: CategoryCardProps) {
  if (variant === "wide") {
    return (
      <article className="group grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[12px] border border-[#D6DED5] bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#36945D] hover:shadow-[0_18px_36px_-14px_rgba(18,61,43,0.16)]">
        <Link
          href={`/products?category=${category.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[260px] overflow-hidden bg-[#EDF3EA]"
        >
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        </Link>
        <div className="md:col-span-7 flex flex-col justify-between p-6 lg:p-7">
          <div>
            <span className="inline-block rounded-[6px] bg-[#EDF3EA] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.11em] text-[#174B35]">
              {category.shortLabel}
            </span>
            <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-[23px] font-bold text-[#18231D] group-hover:text-[#123D2B] transition-colors">
              <Link href={`/products?category=${category.slug}`}>
                {category.name}
              </Link>
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#39483F]">
              {category.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E5EAE4] flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-[#54645B]">
              {category.targetAudience}
            </span>
            <Link
              href={`/products?category=${category.slug}`}
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#123D2B] group-hover:text-[#36945D] transition-colors shrink-0"
            >
              View Products
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-[12px] border border-[#D6DED5] bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#36945D] hover:shadow-[0_18px_36px_-14px_rgba(18,61,43,0.16)]">
      <Link
        href={`/products?category=${category.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative aspect-[16/9] w-full overflow-hidden bg-[#EDF3EA]"
      >
        <Image
          src={category.image}
          alt={category.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="inline-block rounded-[6px] bg-[#EDF3EA] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.11em] text-[#174B35]">
            {category.shortLabel}
          </span>
          <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-[22px] font-bold text-[#18231D] group-hover:text-[#123D2B] transition-colors">
            <Link href={`/products?category=${category.slug}`}>
              {category.name}
            </Link>
          </h3>
          <p className="mt-2.5 text-[15px] leading-[1.65] text-[#39483F]">
            {category.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E5EAE4] flex items-center justify-between">
          <span className="text-[12.5px] font-medium text-[#54645B]">
            {category.targetAudience}
          </span>
          <Link
            href={`/products?category=${category.slug}`}
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#123D2B] group-hover:text-[#36945D] transition-colors shrink-0"
          >
            View Products
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
