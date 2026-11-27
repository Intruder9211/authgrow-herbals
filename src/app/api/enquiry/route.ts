import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEnquiryEmails } from "@/lib/email";

interface EnquiryPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  companyName?: string;
  enquiryType?: string;
  productInterest?: string;
  message?: string;
  consent?: boolean;
  website_url?: string;
  formStartedAt?: number;
}

const VALID_ENQUIRY_TYPES = new Set([
  "General Enquiry",
  "Product Enquiry",
  "Distributor Enquiry",
  "Business Partnership",
  "Other",
]);

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as EnquiryPayload;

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

    const fullName = (body.fullName ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const email = (body.email ?? "").trim();
    const companyName = (body.companyName ?? "").trim();
    const enquiryType = (body.enquiryType ?? "").trim();
    const productInterest = (body.productInterest ?? "").trim();
    const message = (body.message ?? "").trim();

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = "Please enter your full name.";
    }
    if (!isValidPhone(phone)) {
      fieldErrors.phone = "Please provide a valid contact phone number.";
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = "Please provide a valid email address.";
    }
    if (!VALID_ENQUIRY_TYPES.has(enquiryType)) {
      fieldErrors.enquiryType = "Please select a valid enquiry type.";
    }
    if (message.length < 10) {
      fieldErrors.message =
        "Please include brief details of your requirement (at least 10 characters).";
    }
    if (!body.consent) {
      fieldErrors.consent =
        "Please confirm consent to process your enquiry details.";
    }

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
            "Your enquiry was already received. Our team will respond shortly.",
        },
        { status: 200 }
      );
    }

    const referenceId = `AGH-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date();

    const created = await prisma.enquirySubmission.create({
      data: {
        referenceId,
        kind: "general",
        name: fullName,
        companyName: companyName || null,
        phone,
        email,
        enquiryType,
        productInterest: productInterest || null,
        message,
      },
    });

    await sendEnquiryEmails(created.id, {
      referenceId,
      kind: "general",
      name: fullName,
      email,
      phone,
      companyName: companyName || null,
      enquiryType,
      productInterest: productInterest || null,
      message,
      submittedAt,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        submittedAt: submittedAt.toISOString(),
        message:
          "Your enquiry has been recorded and routed to the Authgrow Herbals team.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry submission error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to process enquiry right now." },
      { status: 500 }
    );
  }
}
