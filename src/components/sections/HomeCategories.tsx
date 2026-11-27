import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicCategory } from "@/lib/data-service";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryCard } from "@/components/products/CategoryCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { BotanicalBackground } from "@/components/ui/BotanicalBackground";

export function HomeCategories({
  categories,
}: {
  categories: PublicCategory[];
}) {
  const firstRow = categories.slice(0, 2);
  const remaining = categories.slice(2);

  return (
    <section className="relative overflow-hidden bg-[#F5F7F0] bg-botanical-grid py-20 lg:py-24 border-b border-[#E5EAE4]">
      <BotanicalBackground variant="light" position="top-right" />

      <div className="container-editorial relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Product Categories"
            title="Explore Our Product Range"
            description="Discover nutrition and healthcare solutions for animal wellness across dairy, poultry, mineral, and clinical care lines."
          />
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-[7px] border border-[#BAC8BA] bg-white px-5 py-2.5 text-[14px] font-bold text-[#123D2B] hover:border-[#123D2B] hover:bg-[#123D2B] hover:text-white transition-all duration-200 shrink-0"
          >
            Browse Complete Catalogue
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="space-y-6">
          {firstRow.length > 0 && (
            <MotionReveal>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {firstRow.map((cat) => (
                  <CategoryCard key={cat.slug} category={cat} variant="wide" />
                ))}
              </div>
            </MotionReveal>
          )}

          {remaining.length > 0 && (
            <MotionReveal delay={0.08}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {remaining.map((cat) => (
                  <CategoryCard
                    key={cat.slug}
                    category={cat}
                    variant="standard"
                  />
                ))}
              </div>
            </MotionReveal>
          )}
        </div>
      </div>
    </section>
  );
}
