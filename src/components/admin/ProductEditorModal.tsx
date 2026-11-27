"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  Upload,
  Plus,
  Trash2,
  Loader2,
  AlertCircle,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import type { PublicCategory, PublicProduct } from "@/lib/data-service";

interface ProductImageDraft {
  url: string;
  storageKey: string | null;
  alt: string;
  caption: string;
  isOriginal: boolean;
}

interface SpecDraft {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

interface ProductEditorModalProps {
  product: PublicProduct | null;
  categories: PublicCategory[];
  csrfToken: string;
  defaultIndiamartUrl: string;
  onClose: () => void;
  onSaved: () => void;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ProductEditorModal({
  product,
  categories,
  csrfToken,
  defaultIndiamartUrl,
  onClose,
  onSaved,
}: ProductEditorModalProps) {
  const isEditing = Boolean(product);

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugEditedManually, setSlugEditedManually] = useState(Boolean(product));
  const [categoryId, setCategoryId] = useState(
    product?.categoryId ?? categories[0]?.id ?? ""
  );
  const [form, setForm] = useState(product?.form ?? "Liquid");
  const [targetSpecies, setTargetSpecies] = useState(
    product?.targetSpecies.join(", ") ?? "Cattle, Buffalo"
  );
  const [shortDescription, setShortDescription] = useState(
    product?.shortDescription ?? ""
  );
  const [introduction, setIntroduction] = useState(product?.introduction ?? "");
  const [compositionNote, setCompositionNote] = useState(
    product?.compositionNote ?? ""
  );
  const [packagingNote, setPackagingNote] = useState(
    product?.packagingNote ?? ""
  );
  const [usageGuidanceNote, setUsageGuidanceNote] = useState(
    product?.usageGuidanceNote ?? ""
  );
  const [indiamartUrl, setIndiamartUrl] = useState(
    product?.indiamartUrl ?? defaultIndiamartUrl
  );
  const [status, setStatus] = useState<"PUBLISHED" | "DRAFT">(
    product?.status ?? "PUBLISHED"
  );
  const [featured, setFeatured] = useState(product?.featured ?? false);
  const [seoTitle, setSeoTitle] = useState(product?.seoTitle ?? "");
  const [seoDescription, setSeoDescription] = useState(
    product?.seoDescription ?? ""
  );

  const [images, setImages] = useState<ProductImageDraft[]>(
    product?.images.map((i) => ({
      url: i.src,
      storageKey: i.storageKey ?? null,
      alt: i.alt,
      caption: i.caption,
      isOriginal: i.isOriginal,
    })) ?? []
  );
  const [manualImageUrl, setManualImageUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

  const [specifications, setSpecifications] = useState<SpecDraft[]>(
    product?.specifications.length
      ? product.specifications
      : [
          { label: "Product Type", value: "" },
          { label: "Dosage Form", value: "Liquid" },
          { label: "Target Species", value: "Cattle & Livestock" },
        ]
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugEditedManually) {
      setSlug(slugify(val));
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setError("");
    setUploadingImage(true);

    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          headers: {
            "x-csrf-token": csrfToken,
          },
          body: fd,
        });

        const data = await res.json();
        if (!res.ok || !data.ok) {
          throw new Error(data.error || "Upload failed.");
        }

        setImages((prev) => [
          ...prev,
          {
            url: data.url,
            storageKey: data.storageKey,
            alt: name || file.name,
            caption: name || "Product Packaging",
            isOriginal: true,
          },
        ]);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to upload image."
      );
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = manualImageUrl.trim();
    if (!trimmed) return;
    setImages((prev) => [
      ...prev,
      {
        url: trimmed,
        storageKey: null,
        alt: name || "Authgrow Herbals Product",
        caption: name || "Product Packaging",
        isOriginal: true,
      },
    ]);
    setManualImageUrl("");
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Product name is required.");
      return;
    }
    if (!slug.trim()) {
      setError("Product slug is required.");
      return;
    }
    if (shortDescription.trim().length < 10) {
      setError("Short description must be at least 10 characters.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim(),
        categoryId,
        form: form.trim(),
        targetSpecies: targetSpecies
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        shortDescription: shortDescription.trim(),
        introduction: introduction.trim() || shortDescription.trim(),
        compositionNote: compositionNote.trim(),
        packagingNote: packagingNote.trim(),
        usageGuidanceNote: usageGuidanceNote.trim(),
        indiamartUrl: indiamartUrl.trim() || defaultIndiamartUrl,
        specifications: specifications.filter(
          (s) => s.label.trim() && s.value.trim()
        ),
        images,
        status,
        featured,
        seoTitle: seoTitle.trim() || null,
        seoDescription: seoDescription.trim() || null,
      };

      const url = isEditing
        ? `/api/admin/products/${product!.id}`
        : "/api/admin/products";
      const method = isEditing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": csrfToken,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to save product.");
        setSaving(false);
        return;
      }

      onSaved();
    } catch {
      setError("Network error while saving product.");
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-[7px] border border-[#BAC8BA] bg-white px-3.5 py-2 text-[14.5px] text-[#18231D] focus:border-[#36945D] focus:outline-none";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? `Edit ${product?.name}` : "Create Product"}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0D2C20]/75 backdrop-blur-xs p-3 sm:p-6"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[14px] border border-[#BAC8BA] bg-[#FCFDF9] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5EAE4] bg-white px-6 py-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#36945D]">
              Product Management
            </span>
            <h2 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold text-[#123D2B]">
              {isEditing ? `Edit Product: ${product?.name}` : "Create New Product"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-[7px] border border-[#D6DED5] p-2 text-[#39483F] hover:bg-[#EDF3EA] hover:text-[#123D2B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-6 py-6 space-y-6"
        >
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-[8px] border border-[#C94C4C]/40 bg-[#C94C4C]/10 p-3.5 text-[14px] font-medium text-[#8F2828]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#C94C4C]" />
              <span>{error}</span>
            </div>
          )}

          {/* Core Identity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                Product Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g., Oliv Liver Tonic"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => {
                  setSlugEditedManually(true);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="oliv-liver-tonic"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                Category *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className={inputClass}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                Dosage Form *
              </label>
              <input
                type="text"
                value={form}
                onChange={(e) => setForm(e.target.value)}
                placeholder="Liquid, Powder, Bolus..."
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                Target Species (comma-separated)
              </label>
              <input
                type="text"
                value={targetSpecies}
                onChange={(e) => setTargetSpecies(e.target.value)}
                placeholder="Cattle, Buffalo, Poultry"
                className={inputClass}
              />
            </div>
          </div>

          {/* Publishing Status & Featured */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-[10px] border border-[#D6DED5] bg-white p-4">
            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                Publishing Status
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "PUBLISHED" | "DRAFT")
                }
                className={inputClass}
              >
                <option value="PUBLISHED">Published (Visible on Website)</option>
                <option value="DRAFT">Draft (Hidden from Public)</option>
              </select>
            </div>

            <div className="flex items-center justify-between pt-2 sm:pt-5">
              <div>
                <p className="text-[13.5px] font-bold text-[#18231D]">
                  Featured Product
                </p>
                <p className="text-[12px] text-[#54645B]">
                  Display on homepage featured products section
                </p>
              </div>
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-5 w-5 rounded border-[#BAC8BA] text-[#36945D] focus:ring-[#36945D]"
              />
            </div>
          </div>

          {/* Descriptions */}
          <div className="space-y-4">
            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                Short Description * (shown on catalogue cards)
              </label>
              <textarea
                rows={2}
                required
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                Detailed Introduction
              </label>
              <textarea
                rows={3}
                value={introduction}
                onChange={(e) => setIntroduction(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                  Composition Overview
                </label>
                <textarea
                  rows={3}
                  value={compositionNote}
                  onChange={(e) => setCompositionNote(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                  Packaging Details
                </label>
                <textarea
                  rows={3}
                  value={packagingNote}
                  onChange={(e) => setPackagingNote(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                  Usage Instructions
                </label>
                <textarea
                  rows={3}
                  value={usageGuidanceNote}
                  onChange={(e) => setUsageGuidanceNote(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                Direct IndiaMART Product URL
              </label>
              <input
                type="url"
                value={indiamartUrl}
                onChange={(e) => setIndiamartUrl(e.target.value)}
                placeholder="https://www.indiamart.com/proddetail/..."
                className={inputClass}
              />
            </div>
          </div>

          {/* Product Images */}
          <div className="rounded-[10px] border border-[#D6DED5] bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-[family-name:var(--font-manrope)] text-[16px] font-bold text-[#123D2B]">
                  Product Images (Neon Object Storage)
                </h3>
                <p className="text-[12.5px] text-[#54645B]">
                  Upload JPG, PNG, or WebP files (max 5 MB) or add an existing
                  image URL. First image is primary.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-[7px] bg-[#36945D] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#174B35] transition-colors">
                {uploadingImage ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    Upload Image(s)
                  </>
                )}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  disabled={uploadingImage}
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={manualImageUrl}
                onChange={(e) => setManualImageUrl(e.target.value)}
                placeholder="Or paste image path/URL (e.g., /images/original/...)"
                className={inputClass}
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="shrink-0 rounded-[7px] border border-[#123D2B] px-4 py-2 text-[13px] font-bold text-[#123D2B] hover:bg-[#EDF3EA]"
              >
                Add URL
              </button>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {images.map((img, idx) => (
                  <div
                    key={img.url + idx}
                    className="flex items-start gap-3 rounded-[8px] border border-[#E5EAE4] bg-[#FCFDF9] p-3"
                  >
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[6px] border border-[#D6DED5] bg-white">
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        sizes="64px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <input
                        type="text"
                        value={img.caption}
                        onChange={(e) =>
                          setImages((prev) =>
                            prev.map((item, i) =>
                              i === idx
                                ? { ...item, caption: e.target.value }
                                : item
                            )
                          )
                        }
                        placeholder="Image caption"
                        className="w-full rounded border border-[#D6DED5] bg-white px-2 py-1 text-[12.5px]"
                      />
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => moveImage(idx, -1)}
                          disabled={idx === 0}
                          className="rounded border border-[#D6DED5] p-1 text-[#39483F] disabled:opacity-40"
                          title="Move up"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(idx, 1)}
                          disabled={idx === images.length - 1}
                          className="rounded border border-[#D6DED5] p-1 text-[#39483F] disabled:opacity-40"
                          title="Move down"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setImages((prev) =>
                              prev.filter((_, i) => i !== idx)
                            )
                          }
                          className="ml-auto rounded border border-[#C94C4C]/40 px-2 py-1 text-[11.5px] font-bold text-[#C94C4C] hover:bg-[#C94C4C]/10"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Specifications */}
          <div className="rounded-[10px] border border-[#D6DED5] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-[family-name:var(--font-manrope)] text-[16px] font-bold text-[#123D2B]">
                Product Features &amp; Specifications
              </h3>
              <button
                type="button"
                onClick={() =>
                  setSpecifications((prev) => [...prev, { label: "", value: "" }])
                }
                className="inline-flex items-center gap-1 rounded-[6px] bg-[#EDF3EA] px-3 py-1.5 text-[12.5px] font-bold text-[#123D2B] hover:bg-[#36945D] hover:text-white transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Specification
              </button>
            </div>

            {specifications.map((spec, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={spec.label}
                  onChange={(e) =>
                    setSpecifications((prev) =>
                      prev.map((s, i) =>
                        i === idx ? { ...s, label: e.target.value } : s
                      )
                    )
                  }
                  placeholder="Label (e.g., Pack Size)"
                  className={`${inputClass} col-span-5`}
                />
                <input
                  type="text"
                  value={spec.value}
                  onChange={(e) =>
                    setSpecifications((prev) =>
                      prev.map((s, i) =>
                        i === idx ? { ...s, value: e.target.value } : s
                      )
                    )
                  }
                  placeholder="Value (e.g., 1 Litre)"
                  className={`${inputClass} col-span-6`}
                />
                <button
                  type="button"
                  onClick={() =>
                    setSpecifications((prev) => prev.filter((_, i) => i !== idx))
                  }
                  aria-label="Remove specification"
                  className="col-span-1 flex justify-center p-2 text-[#C94C4C] hover:bg-[#C94C4C]/10 rounded"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {/* SEO Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-[10px] border border-[#D6DED5] bg-white p-5">
            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                SEO Title (Optional)
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder={`${name || "Product"} | Authgrow Herbals`}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[13px] font-bold text-[#18231D] mb-1">
                SEO Meta Description (Optional)
              </label>
              <input
                type="text"
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Concise search summary..."
                className={inputClass}
              />
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="sticky bottom-0 flex items-center justify-end gap-3 border-t border-[#E5EAE4] bg-white px-6 py-4 -mx-6 -mb-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[7px] border border-[#BAC8BA] bg-white px-5 py-2.5 text-[14px] font-bold text-[#18231D] hover:bg-[#F5F7F0]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploadingImage}
              className="inline-flex items-center gap-2 rounded-[7px] bg-[#123D2B] px-6 py-2.5 text-[14px] font-bold text-white hover:bg-[#174B35] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {isEditing ? "Save Changes" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
