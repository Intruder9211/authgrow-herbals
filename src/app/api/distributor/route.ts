import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEnquiryEmails } from "@/lib/email";

interface DistributorPayload {
  name?: string;
  businessName?: string;
  phone?: string;
  email?: string;
  city?: string;
  state?: string;
  businessType?: string;
  message?: string;
  consent?: boolean;
  website_url?: string;
  formStartedAt?: number;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as DistributorPayload;

    if (body.website_url && body.website_url.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected." },
        { status: 400 }
      );
    }

    if (
      typeof body.formStartedAt === "number" &&
      Date.now() - body.formStartedAt < 1200
    ) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment before submitting." },
        { status: 429 }
      );
    }

    const name = (body.name ?? "").trim();
    const businessName = (body.businessName ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const city = (body.city ?? "").trim();
    const state = (body.state ?? "").trim();
    const businessType = (body.businessType ?? "").trim();
    const message = (body.message ?? "").trim();

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2) fieldErrors.name = "Please enter your full name.";
    if (businessName.length < 2)
      fieldErrors.businessName = "Please enter your firm or business name.";
    if (!isValidPhone(phone))
      fieldErrors.phone = "Please provide a valid phone number.";
    if (!isValidEmail(email))
      fieldErrors.email = "Please provide a valid email address.";
    if (city.length < 2) fieldErrors.city = "Please enter your city.";
    if (state.length < 2) fieldErrors.state = "Please enter your state.";
    if (businessType.length < 2)
      fieldErrors.businessType = "Please select your business type.";
    if (message.length < 10)
      fieldErrors.message =
        "Please share brief details on your distribution coverage or inquiry.";
    if (!body.consent)
      fieldErrors.consent =
        "Please confirm consent to review your partnership enquiry.";

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { ok: false, error: "Validation failed.", fieldErrors },
        { status: 400 }
      );
    }

    const recentDuplicate = await prisma.enquirySubmission.findFirst({
      where: {
        email,
        message,
        createdAt: { gte: new Date(Date.now() - 60_000) },
      },
    });
    if (recentDuplicate) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: recentDuplicate.referenceId,
          submittedAt: recentDuplicate.createdAt.toISOString(),
          message:
            "Your distributor partnership enquiry was already received.",
        },
        { status: 200 }
      );
    }

    const referenceId = `AGH-DIST-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date();

    const created = await prisma.enquirySubmission.create({
      data: {
        referenceId,
        kind: "distributor",
        name,
        companyName: businessName,
        phone,
        email,
        city,
        state,
        businessType,
        message,
      },
    });

    await sendEnquiryEmails(created.id, {
      referenceId,
      kind: "distributor",
      name,
      email,
      phone,
      companyName: businessName,
      city,
      state,
      businessType,
      message,
      submittedAt,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt: submittedAt.toISOString(),
        message:
          "Your distributor partnership enquiry has been received. Our team will evaluate territory suitability and connect with you.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Distributor enquiry error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to process distributor enquiry right now." },
      { status: 500 }
    );
  }
}
