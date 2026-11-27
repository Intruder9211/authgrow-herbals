import crypto from "crypto";
import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { NextRequest } from "next/server";
import { prisma } from "./prisma";

export const SESSION_COOKIE_NAME = "authgrow_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 1000 * 60 * 15; // 15 minutes

function hashSessionToken(rawToken: string): string {
  const secret = process.env.SESSION_SECRET || "fallback-dev-secret-change-me";
  return crypto
    .createHmac("sha256", secret)
    .update(rawToken)
    .digest("hex");
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(
  plain: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

/**
 * Ensures initial admin account exists from server-only environment variables
 * when the AdminUser table is empty.
 */
export async function ensureInitialAdminSeeded(): Promise<void> {
  const count = await prisma.adminUser.count();
  if (count > 0) return;

  const email = (
    process.env.ADMIN_INITIAL_EMAIL || "admin@authgrowherbals.com"
  )
    .trim()
    .toLowerCase();
  const username = (process.env.ADMIN_INITIAL_USERNAME || "authgrowadmin")
    .trim()
    .toLowerCase();
  const password = process.env.ADMIN_INITIAL_PASSWORD;

  if (!password || password.length < 8) {
    throw new Error(
      "ADMIN_INITIAL_PASSWORD must be configured in environment variables (min 8 chars)."
    );
  }

  const passwordHash = await hashPassword(password);
  await prisma.adminUser.create({
    data: {
      email,
      username,
      name: "Authgrow Administrator",
      passwordHash,
    },
  });
}

export async function getClientIp(req?: NextRequest): Promise<string> {
  if (req) {
    const fwd = req.headers.get("x-forwarded-for");
    if (fwd) return fwd.split(",")[0].trim();
    return req.headers.get("x-real-ip") || "unknown";
  }
  const hdrs = await headers();
  const fwd = hdrs.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return hdrs.get("x-real-ip") || "unknown";
}

export async function checkLoginRateLimit(
  identifier: string,
  ipAddress: string
): Promise<{ allowed: boolean; retryAfterSeconds?: number }> {
  const normalized = identifier.trim().toLowerCase();
  const attempt = await prisma.loginAttempt.findUnique({
    where: {
      identifier_ipAddress: {
        identifier: normalized,
        ipAddress,
      },
    },
  });

  if (attempt?.lockedUntil && attempt.lockedUntil > new Date()) {
    const retryAfterSeconds = Math.ceil(
      (attempt.lockedUntil.getTime() - Date.now()) / 1000
    );
    return { allowed: false, retryAfterSeconds };
  }

  return { allowed: true };
}

export async function recordFailedLogin(
  identifier: string,
  ipAddress: string
): Promise<void> {
  const normalized = identifier.trim().toLowerCase();
  const existing = await prisma.loginAttempt.findUnique({
    where: {
      identifier_ipAddress: {
        identifier: normalized,
        ipAddress,
      },
    },
  });

  const nextCount = (existing?.failedCount ?? 0) + 1;
  const lockedUntil =
    nextCount >= MAX_FAILED_ATTEMPTS
      ? new Date(Date.now() + LOCK_DURATION_MS)
      : null;

  await prisma.loginAttempt.upsert({
    where: {
      identifier_ipAddress: {
        identifier: normalized,
        ipAddress,
      },
    },
    update: {
      failedCount: nextCount,
      lockedUntil,
    },
    create: {
      identifier: normalized,
      ipAddress,
      failedCount: nextCount,
      lockedUntil,
    },
  });
}

export async function clearLoginAttempts(
  identifier: string,
  ipAddress: string
): Promise<void> {
  const normalized = identifier.trim().toLowerCase();
  await prisma.loginAttempt
    .delete({
      where: {
        identifier_ipAddress: {
          identifier: normalized,
          ipAddress,
        },
      },
    })
    .catch(() => {});
}

export async function createAdminSession(
  userId: string,
  req: NextRequest
): Promise<{ csrfToken: string }> {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashSessionToken(rawToken);
  const csrfToken = crypto.randomBytes(24).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  const ipAddress = await getClientIp(req);
  const userAgent = req.headers.get("user-agent")?.slice(0, 250) || null;

  // Clean expired sessions opportunistically
  await prisma.adminSession.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });

  await prisma.adminSession.create({
    data: {
      tokenHash,
      csrfToken,
      userId,
      ipAddress,
      userAgent,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });

  return { csrfToken };
}

export interface ActiveAdminSession {
  sessionId: string;
  csrfToken: string;
  user: {
    id: string;
    email: string;
    username: string;
    name: string;
  };
}

export async function getAdminSession(): Promise<ActiveAdminSession | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const session = await prisma.adminSession.findUnique({
    where: { tokenHash },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          username: true,
          name: true,
        },
      },
    },
  });

  if (!session || session.expiresAt <= new Date()) {
    if (session) {
      await prisma.adminSession
        .delete({ where: { id: session.id } })
        .catch(() => {});
    }
    return null;
  }

  return {
    sessionId: session.id,
    csrfToken: session.csrfToken,
    user: session.user,
  };
}

export async function destroyAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (rawToken) {
    const tokenHash = hashSessionToken(rawToken);
    await prisma.adminSession
      .deleteMany({ where: { tokenHash } })
      .catch(() => {});
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
}

/**
 * Verifies authenticated admin session + CSRF token + same-origin check
 * for protected admin API mutations.
 */
export async function requireAdminApi(
  req: NextRequest,
  requireCsrf = true
): Promise<
  | { ok: true; session: ActiveAdminSession }
  | { ok: false; status: number; error: string }
> {
  const session = await getAdminSession();
  if (!session) {
    return { ok: false, status: 401, error: "Unauthorized. Please log in." };
  }

  if (
    requireCsrf &&
    ["POST", "PUT", "PATCH", "DELETE"].includes(req.method.toUpperCase())
  ) {
    const origin = req.headers.get("origin");
    const host = req.headers.get("host");
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return {
            ok: false,
            status: 403,
            error: "Forbidden: Cross-origin request rejected.",
          };
        }
      } catch {
        return { ok: false, status: 403, error: "Invalid origin header." };
      }
    }

    const headerCsrf = req.headers.get("x-csrf-token");
    if (!headerCsrf || headerCsrf !== session.csrfToken) {
      return {
        ok: false,
        status: 403,
        error: "Invalid or missing CSRF token. Refresh the dashboard.",
      };
    }
  }

  return { ok: true, session };
}
