import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, requireAdminApi, verifyPassword } from "@/lib/auth";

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
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const username = String(body.username ?? "").trim().toLowerCase();
    const currentPassword = String(body.currentPassword ?? "");
    const newPassword = String(body.newPassword ?? "");

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Display name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid admin email address." },
        { status: 400 }
      );
    }

    if (!/^[a-z0-9_.-]{3,32}$/.test(username)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Username must be 3–32 characters (letters, numbers, _, ., -).",
        },
        { status: 400 }
      );
    }

    const user = await prisma.adminUser.findUnique({
      where: { id: auth.session.user.id },
    });
    if (!user) {
      return NextResponse.json(
        { ok: false, error: "Admin account not found." },
        { status: 404 }
      );
    }

    let passwordHash = user.passwordHash;
    if (newPassword.length > 0) {
      if (!currentPassword) {
        return NextResponse.json(
          {
            ok: false,
            error: "Current password is required to set a new password.",
          },
          { status: 400 }
        );
      }
      const matches = await verifyPassword(currentPassword, user.passwordHash);
      if (!matches) {
        return NextResponse.json(
          { ok: false, error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      if (newPassword.length < 8) {
        return NextResponse.json(
          {
            ok: false,
            error: "New password must be at least 8 characters long.",
          },
          { status: 400 }
        );
      }
      passwordHash = await hashPassword(newPassword);
    }

    const updated = await prisma.adminUser.update({
      where: { id: user.id },
      data: { name, email, username, passwordHash },
      select: { id: true, email: true, username: true, name: true },
    });

    return NextResponse.json({ ok: true, user: updated });
  } catch (err) {
    console.error("Account update error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to update account settings." },
      { status: 500 }
    );
  }
}
