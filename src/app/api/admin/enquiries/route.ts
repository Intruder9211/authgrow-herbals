import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { EnquiryStatus } from "@prisma/client";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, false);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  const enquiries = await prisma.enquirySubmission.findMany({
    orderBy: { createdAt: "desc" },
  });

  const newCount = enquiries.filter(
    (e) => e.status === EnquiryStatus.NEW
  ).length;

  return NextResponse.json({
    ok: true,
    newCount,
    enquiries: enquiries.map((e) => ({
      ...e,
      createdAt: e.createdAt.toISOString(),
      updatedAt: e.updatedAt.toISOString(),
    })),
  });
}
