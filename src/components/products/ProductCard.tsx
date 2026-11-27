import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { PublicProduct } from "@/lib/data-service";

interface ProductCardProps {
  product: PublicProduct;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const leadImage = product.images[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-[12px] border border-[#D6DED5] bg-white transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#36945D] hover:shadow-[0_18px_36px_-14px_rgba(18,61,43,0.18)]">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square w-full overflow-hidden bg-white border-b border-[#E5EAE4] p-4"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="relative h-full w-full">
          <Image
            src={leadImage.src}
            alt={leadImage.alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`${
              leadImage.isOriginal ? "object-contain" : "object-cover"
            } transition-transform duration-500 ease-out group-hover:scale-[1.05]`}
          />
        </div>
        <span className="absolute top-3 left-3 rounded-[6px] border border-[#BAC8BA] bg-[#FCFDF9]/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#123D2B] shadow-xs">
          {product.form}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 bg-[#FCFDF9]">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.04em] text-[#36945D] whitespace-nowrap">
              {product.categoryName}
            </span>
            <a
              href={product.indiamartUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`View ${product.name} on IndiaMART`}
              className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#54645B] hover:text-[#123D2B] transition-colors"
            >
              IndiaMART
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <h3 className="mt-1.5 font-[family-name:var(--font-manrope)] text-[20px] font-bold leading-snug text-[#18231D] group-hover:text-[#123D2B] transition-colors">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>

          <p className="mt-2 text-[14.5px] leading-[1.6] text-[#39483F] line-clamp-3">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#E5EAE4] flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] font-medium text-[#54645B] truncate">
            {product.targetSpecies.slice(0, 2).join(" · ")}
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 rounded-[6px] bg-[#EDF3EA] px-2.5 py-1.5 text-[12.5px] font-bold text-[#123D2B] group-hover:bg-[#123D2B] group-hover:text-white transition-all duration-200 shrink-0"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
