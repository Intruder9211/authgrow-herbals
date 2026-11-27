"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X, SlidersHorizontal } from "lucide-react";
import type { PublicCategory, PublicProduct } from "@/lib/data-service";
import { ProductGrid, ProductGridSkeleton } from "./ProductGrid";
import { CustomSelect } from "@/components/ui/CustomSelect";

type SortOption = "featured" | "name-asc" | "name-desc" | "category";

export function ProductCatalogueClient({
  products,
  categories,
}: {
  products: PublicProduct[];
  categories: PublicCategory[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramCategory = searchParams.get("category");
  const selectedCategory: string =
    paramCategory && categories.some((c) => c.slug === paramCategory)
      ? paramCategory
      : "all";

  const dosageForms = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.form))).sort();
    return ["all", ...unique];
  }, [products]);

  const [selectedForm, setSelectedForm] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [isFiltering, setIsFiltering] = useState(false);

  const handleCategoryChange = (cat: string) => {
    setIsFiltering(true);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "all") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
    setTimeout(() => setIsFiltering(false), 160);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedForm !== "all" && product.form !== selectedForm) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.categoryName,
          product.form,
          product.shortDescription,
          ...product.targetSpecies,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "category") {
      sorted.sort((a, b) => a.categoryName.localeCompare(b.categoryName));
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return sorted;
  }, [products, selectedCategory, selectedForm, searchQuery, sortBy]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedForm("all");
    setSortBy("featured");
    handleCategoryChange("all");
  };

  return (
    <div className="space-y-8">
      {/* Category Navigation Pills */}
      <div
        role="tablist"
        aria-label="Filter products by category"
        className="flex flex-wrap items-center gap-2.5 border-b border-[#E5EAE4] pb-6"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => handleCategoryChange("all")}
          className={`rounded-[7px] px-4 py-2 text-[13.5px] font-bold transition-colors ${
            selectedCategory === "all"
              ? "bg-[#123D2B] text-white"
              : "border border-[#D6DED5] bg-white text-[#39483F] hover:border-[#123D2B] hover:text-[#123D2B]"
          }`}
        >
          All Categories ({products.length})
        </button>

        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat.slug).length;
          const active = selectedCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(cat.slug)}
              className={`rounded-[7px] px-4 py-2 text-[13.5px] font-bold transition-colors ${
                active
                  ? "bg-[#123D2B] text-white"
                  : "border border-[#D6DED5] bg-white text-[#39483F] hover:border-[#123D2B] hover:text-[#123D2B]"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Search, Form Filter & Sort Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="relative md:col-span-5">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#54645B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product name, cattle, poultry, bolus..."
            aria-label="Search products"
            className="w-full rounded-[7px] border border-[#D6DED5] bg-white pl-10 pr-10 py-2.5 text-[14.5px] text-[#18231D] placeholder:text-[#54645B] focus:border-[#36945D] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#54645B] hover:text-[#18231D]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="md:col-span-4 flex items-center gap-2">
          <SlidersHorizontal
            className="h-4 w-4 text-[#39483F] shrink-0"
            aria-hidden="true"
          />
          <label htmlFor="form-filter" className="sr-only">
            Filter by dosage form
          </label>
          <CustomSelect
            id="form-filter"
            value={selectedForm}
            searchable={false}
            onChange={(val) => setSelectedForm(val)}
            className="w-full"
            options={dosageForms.map((form) => ({
              value: form,
              label: form === "all" ? "All Dosage Forms" : `Form: ${form}`,
            }))}
          />
        </div>

        <div className="md:col-span-3">
          <label htmlFor="sort-products" className="sr-only">
            Sort products
          </label>
          <CustomSelect
            id="sort-products"
            value={sortBy}
            searchable={false}
            onChange={(val) => setSortBy(val as SortOption)}
            className="w-full"
            options={[
              { value: "featured", label: "Sort: Featured First" },
              { value: "name-asc", label: "Sort: Name (A–Z)" },
              { value: "name-desc", label: "Sort: Name (Z–A)" },
              { value: "category", label: "Sort: Category" },
            ]}
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-[14px] text-[#39483F]">
        <p>
          Showing{" "}
          <span className="font-bold text-[#18231D]">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "formulation" : "formulations"}
        </p>
        {(selectedCategory !== "all" ||
          selectedForm !== "all" ||
          searchQuery.trim() !== "") && (
          <button
            type="button"
            onClick={clearFilters}
            className="font-bold text-[#123D2B] hover:text-[#36945D] underline underline-offset-4"
          >
            Reset All Filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {isFiltering ? (
        <ProductGridSkeleton count={6} />
      ) : filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} columns={3} />
      ) : (
        <div className="rounded-[12px] border border-[#D6DED5] bg-white px-6 py-14 text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
            No Matching Formulations
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-[22px] font-bold text-[#18231D]">
            No products matched your current search or filter criteria.
          </h2>
          <p className="mt-2 text-[15px] text-[#39483F] max-w-md mx-auto">
            Try clearing your filters or searching by species (such as cattle or
            poultry), or contact our team directly for specific formulation
            requests.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex items-center justify-center rounded-[7px] bg-[#123D2B] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#174B35] transition-colors"
          >
            View All Products
          </button>
        </div>
      )}
    </div>
  );
}
