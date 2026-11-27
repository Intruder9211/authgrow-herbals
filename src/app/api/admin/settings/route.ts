import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { getWebsiteSettings } from "@/lib/data-service";

function isValidHttpUrl(value: string): boolean {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, false);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  const settings = await getWebsiteSettings();
  return NextResponse.json({ ok: true, settings });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminApi(req, true);
  if (!auth.ok) {
    return NextResponse.json(
      { ok: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const body = await req.json();

    const whatsappDigits = String(body.whatsappNumber ?? "").replace(/\D/g, "");
    const businessEmail = String(body.businessEmail ?? "").trim();
    const contactPhone = String(body.contactPhone ?? "").trim();
    const indiamartUrl = String(body.indiamartUrl ?? "").trim();
    const indiamartProfileUrl = String(
      body.indiamartProfileUrl ?? indiamartUrl
    ).trim();
    const businessAddress = String(body.businessAddress ?? "").trim();
    const businessHours = String(body.businessHours ?? "").trim();
    const gstin = String(body.gstin ?? "").trim();
    const siteName = String(body.siteName ?? "Authgrow Herbals").trim();
    const tagline = String(
      body.tagline ?? "Growing Health. Nurturing Life."
    ).trim();
    const announcementText = String(
      body.announcementText ?? "Animal Health & Nutrition Solutions"
    ).trim();
    const showFloatingContact = Boolean(body.showFloatingContact ?? true);
    const showMobileBottomNav = Boolean(body.showMobileBottomNav ?? true);
    const adminNotificationEmail = String(
      body.adminNotificationEmail ?? businessEmail
    ).trim();
    const senderName = String(
      body.senderName ?? "Authgrow Herbals"
    ).trim();
    const senderEmail = String(
      body.senderEmail ?? "onboarding@resend.dev"
    ).trim();
    const emailProvider = String(body.emailProvider ?? "resend").trim() || "resend";
    const emailNotificationsEnabled = Boolean(
      body.emailNotificationsEnabled ?? true
    );

    if (whatsappDigits.length < 10 || whatsappDigits.length > 15) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "WhatsApp number must include country code and contain 10–15 digits (e.g., 919027719599).",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid business email address." },
        { status: 400 }
      );
    }

    if (
      adminNotificationEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminNotificationEmail)
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please provide a valid admin notification email address.",
        },
        { status: 400 }
      );
    }

    if (senderEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid sender email address." },
        { status: 400 }
      );
    }

    const phoneDigits = contactPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid contact phone number." },
        { status: 400 }
      );
    }

    if (!isValidHttpUrl(indiamartUrl)) {
      return NextResponse.json(
        {
          ok: false,
          error: "IndiaMART URL must be a valid https:// or http:// link.",
        },
        { status: 400 }
      );
    }

    const updated = await prisma.websiteSettings.upsert({
      where: { id: "singleton" },
      update: {
        siteName,
        tagline,
        whatsappNumber: whatsappDigits,
        businessEmail,
        contactPhone,
        indiamartUrl,
        indiamartProfileUrl: isValidHttpUrl(indiamartProfileUrl)
          ? indiamartProfileUrl
          : indiamartUrl,
        businessAddress,
        businessHours,
        gstin,
        announcementText,
        showFloatingContact,
        showMobileBottomNav,
        adminNotificationEmail: adminNotificationEmail || businessEmail,
        senderName: senderName || "Authgrow Herbals",
        senderEmail: senderEmail || "onboarding@resend.dev",
        emailProvider,
        emailNotificationsEnabled,
      },
      create: {
        id: "singleton",
        siteName,
        tagline,
        whatsappNumber: whatsappDigits,
        businessEmail,
        contactPhone,
        indiamartUrl,
        indiamartProfileUrl: isValidHttpUrl(indiamartProfileUrl)
          ? indiamartProfileUrl
          : indiamartUrl,
        businessAddress,
        businessHours,
        gstin,
        announcementText,
        showFloatingContact,
        showMobileBottomNav,
        adminNotificationEmail: adminNotificationEmail || businessEmail,
        senderName: senderName || "Authgrow Herbals",
        senderEmail: senderEmail || "onboarding@resend.dev",
        emailProvider,
        emailNotificationsEnabled,
      },
    });

    // Revalidate all public pages + root layout so contact info updates everywhere instantly
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/contact");
    revalidatePath("/distributors");
    revalidatePath("/gallery");
    revalidatePath("/about");
    revalidatePath("/quality");

    return NextResponse.json({ ok: true, settings: updated });
  } catch (err) {
    console.error("Update settings error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to save website settings." },
      { status: 500 }
    );
  }
}
