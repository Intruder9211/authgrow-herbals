import React from "react";
import type { PublicProduct } from "@/lib/data-service";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: PublicProduct[];
  columns?: 3 | 4 | 5;
}

export function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  const gridClass =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : columns === 5
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  const gapClass = columns === 5 ? "gap-4 xl:gap-5" : "gap-6";

  return (
    <div className={`grid ${gapClass} ${gridClass}`}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < 2}
        />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-[12px] border border-[#E5EAE4] bg-white animate-pulse"
        >
          <div className="aspect-square bg-[#EDF3EA]" />
          <div className="p-5 space-y-3">
            <div className="h-3 w-24 rounded bg-[#E5EAE4]" />
            <div className="h-5 w-40 rounded bg-[#D6DED5]" />
            <div className="h-3.5 w-full rounded bg-[#EDF3EA]" />
            <div className="h-3.5 w-4/5 rounded bg-[#EDF3EA]" />
          </div>
        </div>
      ))}
    </div>
  );
}
