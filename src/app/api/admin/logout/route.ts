import { NextRequest, NextResponse } from "next/server";
import { destroyAdminSession, requireAdminApi } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  await destroyAdminSession();
  return NextResponse.json({ ok: true });
}
