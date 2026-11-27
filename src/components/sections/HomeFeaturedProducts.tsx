import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicProduct } from "@/lib/data-service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

export function HomeFeaturedProducts({
  products,
  totalCount,
}: {
  products: PublicProduct[];
  totalCount: number;
}) {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24 border-b border-[#E5EAE4]">
      <BotanicalBackground variant="light" position="bottom-left" />

      <div className="container-editorial relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Selected Formulations"
            title="Explore Our Featured Products"
            description="Verified product lines from Authgrow Herbals, presented with clear formulation forms and species applications."
          />
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-[7px] border border-[#123D2B] bg-white px-5 py-2.5 text-[14px] font-bold text-[#123D2B] hover:bg-[#123D2B] hover:text-white transition-all duration-200 shrink-0"
          >
            View All {totalCount} Products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <MotionReveal>
          <ProductGrid products={products} columns={4} />
        </MotionReveal>
      </div>
    </section>
  );
}
