import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  ensureInitialAdminSeeded,
  verifyPassword,
  createAdminSession,
  getClientIp,
  checkLoginRateLimit,
  recordFailedLogin,
  clearLoginAttempts,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    await ensureInitialAdminSeeded();

    const body = await req.json();
    const identifier = String(body.identifier ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!identifier || !password) {
      return NextResponse.json(
        { ok: false, error: "Email/username and password are required." },
        { status: 400 }
      );
    }

    const ipAddress = await getClientIp(req);
    const rate = await checkLoginRateLimit(identifier, ipAddress);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Too many failed login attempts. Please retry in ${Math.ceil(
            (rate.retryAfterSeconds ?? 60) / 60
          )} minute(s).`,
        },
        { status: 429 }
      );
    }

    const user = await prisma.adminUser.findFirst({
      where: {
        OR: [{ email: identifier }, { username: identifier }],
      },
    });

    if (!user) {
      await recordFailedLogin(identifier, ipAddress);
      return NextResponse.json(
        { ok: false, error: "Invalid email/username or password." },
        { status: 401 }
      );
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      await recordFailedLogin(identifier, ipAddress);
      return NextResponse.json(
        { ok: false, error: "Invalid email/username or password." },
        { status: 401 }
      );
    }

    await clearLoginAttempts(identifier, ipAddress);
    const { csrfToken } = await createAdminSession(user.id, req);

    return NextResponse.json({
      ok: true,
      csrfToken,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        name: user.name,
      },
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { ok: false, error: "Authentication service error." },
      { status: 500 }
    );
  }
}
