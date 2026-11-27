import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { uploadProductImage } from "@/lib/storage";

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "No image file provided." },
        { status: 400 }
      );
    }

    const uploaded = await uploadProductImage(file, "products");
    return NextResponse.json({ ok: true, ...uploaded }, { status: 201 });
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Failed to upload product image.";
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
