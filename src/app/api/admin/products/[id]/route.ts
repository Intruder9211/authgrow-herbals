import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ProductStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { deleteProductImageFromStorage } from "@/lib/storage";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, false);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  const { id } = await context.params;
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: { select: { slug: true, name: true } },
      images: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!product) {
    return NextResponse.json(
      { ok: false, error: "Product not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, product });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const { id } = await context.params;
    const existing = await prisma.product.findUnique({
      where: { id },
      include: { images: true },
    });

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Product not found." },
        { status: 404 }
      );
    }

    const body = await req.json();
    const name = String(body.name ?? existing.name).trim();
    const slug = slugify(String(body.slug ?? existing.slug));
    const categoryId = String(body.categoryId ?? existing.categoryId).trim();
    const form = String(body.form ?? existing.form).trim();
    const shortDescription = String(
      body.shortDescription ?? existing.shortDescription
    ).trim();
    const introduction = String(
      body.introduction ?? existing.introduction
    ).trim();
    const compositionNote = String(
      body.compositionNote ?? existing.compositionNote
    ).trim();
    const packagingNote = String(
      body.packagingNote ?? existing.packagingNote
    ).trim();
    const usageGuidanceNote = String(
      body.usageGuidanceNote ?? existing.usageGuidanceNote
    ).trim();
    const indiamartUrl = String(
      body.indiamartUrl ?? existing.indiamartUrl
    ).trim();
    const status =
      body.status === "DRAFT" ? ProductStatus.DRAFT : ProductStatus.PUBLISHED;
    const featured =
      typeof body.featured === "boolean" ? body.featured : existing.featured;
    const seoTitle =
      body.seoTitle !== undefined
        ? String(body.seoTitle ?? "").trim() || null
        : existing.seoTitle;
    const seoDescription =
      body.seoDescription !== undefined
        ? String(body.seoDescription ?? "").trim() || null
        : existing.seoDescription;

    const targetSpecies = Array.isArray(body.targetSpecies)
      ? body.targetSpecies.map((s: unknown) => String(s).trim()).filter(Boolean)
      : existing.targetSpecies;

    const specifications = Array.isArray(body.specifications)
      ? body.specifications
          .filter((s: { label?: string; value?: string }) => s?.label && s?.value)
          .map((s: { label: string; value: string; isPlaceholder?: boolean }) => ({
            label: String(s.label).trim(),
            value: String(s.value).trim(),
            isPlaceholder: Boolean(s.isPlaceholder),
          }))
      : existing.specifications;

    if (slug !== existing.slug) {
      const collision = await prisma.product.findUnique({ where: { slug } });
      if (collision) {
        return NextResponse.json(
          { ok: false, error: `Slug "${slug}" is already used by another product.` },
          { status: 409 }
        );
      }
    }

    const incomingImages = Array.isArray(body.images)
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
      : null;

    // Clean up removed S3 images from Neon Object Storage
    if (incomingImages) {
      const keptKeys = new Set(
        incomingImages.map((i: { storageKey: string | null }) => i.storageKey).filter(Boolean)
      );
      for (const oldImg of existing.images) {
        if (oldImg.storageKey && !keptKeys.has(oldImg.storageKey)) {
          await deleteProductImageFromStorage(oldImg.storageKey);
        }
      }
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name,
        slug,
        categoryId,
        form,
        targetSpecies,
        shortDescription,
        introduction,
        compositionNote,
        packagingNote,
        usageGuidanceNote,
        indiamartUrl,
        specifications: specifications as unknown as object,
        status,
        featured,
        seoTitle,
        seoDescription,
        ...(incomingImages
          ? {
              images: {
                deleteMany: {},
                create: incomingImages,
              },
            }
          : {}),
      },
      include: {
        category: { select: { slug: true, name: true } },
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${existing.slug}`);
    revalidatePath(`/products/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true, product: updated });
  } catch (err) {
    console.error("Update product error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to update product." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const { id } = await context.params;
    const existing = await prisma.product.findUnique({
      where: { id },
      include: { images: true },
    });

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Product not found." },
        { status: 404 }
      );
    }

    for (const img of existing.images) {
      if (img.storageKey) {
        await deleteProductImageFromStorage(img.storageKey);
      }
    }

    await prisma.product.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${existing.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete product error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to delete product." },
      { status: 500 }
    );
  }
}
