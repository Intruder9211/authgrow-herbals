import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { getCategories } from "@/lib/data-service";

function slugify(v: string) {
  return v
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

  const categories = await getCategories(true);
  return NextResponse.json({ ok: true, categories });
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
    const slug = slugify(String(body.slug ?? name));
    const shortLabel = String(body.shortLabel ?? name).trim();
    const description = String(body.description ?? "").trim();
    const editorialFocus = String(body.editorialFocus ?? description).trim();
    const targetAudience = String(
      body.targetAudience ?? "Livestock & Veterinary Operations"
    ).trim();
    const image = String(body.image ?? "/images/cattle-nutrition.jpg").trim();
    const imageAlt = String(body.imageAlt ?? name).trim();

    if (name.length < 2 || !slug || description.length < 5) {
      return NextResponse.json(
        { ok: false, error: "Name, valid slug, and description are required." },
        { status: 400 }
      );
    }

    const exists = await prisma.category.findUnique({ where: { slug } });
    if (exists) {
      return NextResponse.json(
        { ok: false, error: `Category slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const count = await prisma.category.count();
    const created = await prisma.category.create({
      data: {
        name,
        slug,
        shortLabel,
        description,
        editorialFocus,
        targetAudience,
        image,
        imageAlt,
        sortOrder: count,
      },
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/about");

    return NextResponse.json({ ok: true, category: created }, { status: 201 });
  } catch (err) {
    console.error("Create category error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to create category." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await req.json();
    const id = String(body.id ?? "").trim();
    if (!id) {
      return NextResponse.json(
        { ok: false, error: "Category ID is required." },
        { status: 400 }
      );
    }

    const updated = await prisma.category.update({
      where: { id },
      data: {
        name: String(body.name ?? "").trim(),
        shortLabel: String(body.shortLabel ?? "").trim(),
        description: String(body.description ?? "").trim(),
        editorialFocus: String(body.editorialFocus ?? "").trim(),
        targetAudience: String(body.targetAudience ?? "").trim(),
      },
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/about");

    return NextResponse.json({ ok: true, category: updated });
  } catch (err) {
    console.error("Update category error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to update category." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { ok: false, error: "Category ID is required." },
        { status: 400 }
      );
    }

    const attachedProducts = await prisma.product.count({
      where: { categoryId: id },
    });
    if (attachedProducts > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: `Cannot delete category with ${attachedProducts} assigned product(s). Reassign them first.`,
        },
        { status: 409 }
      );
    }

    await prisma.category.delete({ where: { id } });
    revalidatePath("/");
    revalidatePath("/products");

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete category error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to delete category." },
      { status: 500 }
    );
  }
}
