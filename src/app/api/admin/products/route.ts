import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ProductStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { getAllProductsAdmin, getCategories, getDashboardStats } from "@/lib/data-service";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, false);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  const [products, categories, stats] = await Promise.all([
    getAllProductsAdmin(),
    getCategories(true),
    getDashboardStats(),
  ]);

  return NextResponse.json({ ok: true, products, categories, stats });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const rawSlug = String(body.slug ?? "").trim();
    const slug = slugify(rawSlug || name);
    const categoryId = String(body.categoryId ?? "").trim();
    const form = String(body.form ?? "Liquid").trim();
    const shortDescription = String(body.shortDescription ?? "").trim();
    const introduction = String(body.introduction ?? shortDescription).trim();
    const compositionNote = String(body.compositionNote ?? "").trim();
    const packagingNote = String(body.packagingNote ?? "").trim();
    const usageGuidanceNote = String(body.usageGuidanceNote ?? "").trim();
    const indiamartUrl = String(body.indiamartUrl ?? "").trim();
    const status =
      body.status === "DRAFT" ? ProductStatus.DRAFT : ProductStatus.PUBLISHED;
    const featured = Boolean(body.featured);
    const seoTitle = String(body.seoTitle ?? "").trim() || null;
    const seoDescription = String(body.seoDescription ?? "").trim() || null;

    const targetSpecies = Array.isArray(body.targetSpecies)
      ? body.targetSpecies.map((s: unknown) => String(s).trim()).filter(Boolean)
      : String(body.targetSpecies ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);

    const specifications = Array.isArray(body.specifications)
      ? body.specifications
          .filter((s: { label?: string; value?: string }) => s?.label && s?.value)
          .map((s: { label: string; value: string; isPlaceholder?: boolean }) => ({
            label: String(s.label).trim(),
            value: String(s.value).trim(),
            isPlaceholder: Boolean(s.isPlaceholder),
          }))
      : [];

    const images = Array.isArray(body.images)
      ? body.images
          .filter((img: { src?: string; url?: string }) => img?.src || img?.url)
          .map(
            (
              img: {
                src?: string;
                url?: string;
                storageKey?: string | null;
                alt?: string;
                caption?: string;
                isOriginal?: boolean;
              },
              idx: number
            ) => ({
              url: String(img.url || img.src).trim(),
              storageKey: img.storageKey ? String(img.storageKey) : null,
              alt: String(img.alt || name).trim(),
              caption: String(img.caption || name).trim(),
              isOriginal: img.isOriginal !== false,
              sortOrder: idx,
            })
          )
      : [];

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Product name must be at least 2 characters." },
        { status: 400 }
      );
    }
    if (!slug) {
      return NextResponse.json(
        { ok: false, error: "A valid product slug is required." },
        { status: 400 }
      );
    }
    if (!categoryId) {
      return NextResponse.json(
        { ok: false, error: "Please select a product category." },
        { status: 400 }
      );
    }
    if (shortDescription.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Product description must be at least 10 characters." },
        { status: 400 }
      );
    }

    const existingSlug = await prisma.product.findUnique({ where: { slug } });
    if (existingSlug) {
      return NextResponse.json(
        { ok: false, error: `A product with slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const created = await prisma.product.create({
      data: {
        slug,
        name,
        categoryId,
        form,
        targetSpecies: targetSpecies.length > 0 ? targetSpecies : ["Livestock"],
        shortDescription,
        introduction: introduction || shortDescription,
        compositionNote:
          compositionNote ||
          "Official formulation details furnished with technical datasheet.",
        packagingNote:
          packagingNote || "Standard commercial veterinary packaging.",
        usageGuidanceNote:
          usageGuidanceNote ||
          "Use as directed on pack label or by a qualified veterinarian.",
        indiamartUrl:
          indiamartUrl || "https://www.indiamart.com/authgrow-herbals/",
        specifications,
        status,
        featured,
        seoTitle,
        seoDescription,
        images: {
          create:
            images.length > 0
              ? images
              : [
                  {
                    url: "/images/product-liquid.jpg",
                    alt: name,
                    caption: name,
                    isOriginal: false,
                    sortOrder: 0,
                  },
                ],
        },
      },
      include: {
        category: { select: { slug: true, name: true } },
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, product: created }, { status: 201 });
  } catch (err) {
    console.error("Create product error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to create product." },
      { status: 500 }
    );
  }
}
