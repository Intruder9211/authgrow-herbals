"use client";

import React from "react";
import { Download } from "lucide-react";
import type { PublicProduct } from "@/lib/data-service";

export function ProductSpecDownloadButton({ product }: { product: PublicProduct }) {
  const handleDownloadSummary = () => {
    const lines = [
      `AUTHGROW HERBALS — PRODUCT INFORMATION SUMMARY`,
      `=================================================`,
      `Product Name: ${product.name}`,
      `Category: ${product.categoryName}`,
      `Dosage Form: ${product.form}`,
      `Target Species: ${product.targetSpecies.join(", ")}`,
      ``,
      `OVERVIEW`,
      product.introduction,
      ``,
      `SPECIFICATIONS`,
      ...product.specifications.map((s) => `- ${s.label}: ${s.value}`),
      ``,
      `COMPOSITION NOTICE`,
      product.compositionNote,
      ``,
      `PACKAGING DETAILS`,
      product.packagingNote,
      ``,
      `APPROVED USAGE INSTRUCTIONS`,
      product.usageGuidanceNote,
      ``,
      `Note: Official Technical Data Sheet (TDS) and batch Certificate of Analysis (COA) are furnished by Authgrow Herbals upon corporate or veterinary enquiry.`,
    ].join("\n");

    const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Authgrow-Herbals-${product.slug}-summary.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownloadSummary}
      className="inline-flex items-center justify-center gap-2 rounded-[7px] border border-[#BAC8BA] bg-white px-5 py-3 text-[14px] font-semibold text-[#123D2B] hover:border-[#123D2B] hover:bg-[#F5F7F0] transition-colors"
    >
      <Download className="h-4 w-4" />
      Download Product Sheet
    </button>
  );
}
