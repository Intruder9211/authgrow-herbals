import { NextRequest, NextResponse } from "next/server";
import { EnquiryStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";

const VALID_STATUSES = new Set<string>([
  "NEW",
  "CONTACTED",
  "IN_PROGRESS",
  "RESOLVED",
]);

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
    const body = await req.json();
    const status = String(body.status ?? "").trim();

    if (!VALID_STATUSES.has(status)) {
      return NextResponse.json(
        { ok: false, error: "Invalid enquiry status." },
        { status: 400 }
      );
    }

    const updated = await prisma.enquirySubmission.update({
      where: { id },
      data: { status: status as EnquiryStatus },
    });

    return NextResponse.json({
      ok: true,
      enquiry: {
        ...updated,
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      },
    });
  } catch (err) {
    console.error("Update enquiry status error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to update enquiry status." },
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
    await prisma.enquirySubmission.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Delete enquiry error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to delete enquiry." },
      { status: 500 }
    );
  }
}
