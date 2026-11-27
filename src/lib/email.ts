import nodemailer from "nodemailer";
import { prisma } from "./prisma";
import { getWebsiteSettings } from "./data-service";
import {
  buildAdminNotificationEmail,
  buildCustomerConfirmationEmail,
  EnquiryEmailData,
} from "./email-templates";

function createSmtpTransporter() {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!user || !pass) {
    return null;
  }

  return {
    user,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    }),
  };
}

export async function sendEnquiryEmails(
  enquiryId: string,
  enquiry: EnquiryEmailData
): Promise<void> {
  const settings = await getWebsiteSettings();

  if (!settings.emailNotificationsEnabled) {
    await prisma.enquirySubmission.update({
      where: { id: enquiryId },
      data: {
        customerEmailStatus: "SKIPPED",
        adminEmailStatus: "SKIPPED",
      },
    });
    return;
  }

  const smtp = createSmtpTransporter();
  if (!smtp) {
    const msg =
      "SMTP_USER / SMTP_PASS is not configured in server environment.";
    console.warn(`[Authgrow Email] ${msg}`);
    await prisma.enquirySubmission.update({
      where: { id: enquiryId },
      data: {
        customerEmailStatus: "FAILED",
        customerEmailError: msg,
        adminEmailStatus: "FAILED",
        adminEmailError: msg,
      },
    });
    return;
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://authgrowherbals.com";
  const senderEmail =
    settings.senderEmail && settings.senderEmail !== "onboarding@resend.dev"
      ? settings.senderEmail
      : smtp.user;
  const fromAddress = `"${settings.senderName}" <${senderEmail}>`;

  let customerEmailStatus = "SENT";
  let customerEmailError: string | null = null;
  let adminEmailStatus = "SENT";
  let adminEmailError: string | null = null;

  // 1. Customer Confirmation Email
  try {
    const customerTpl = buildCustomerConfirmationEmail(
      enquiry,
      settings,
      siteUrl
    );
    await smtp.transporter.sendMail({
      from: fromAddress,
      to: enquiry.email,
      subject: customerTpl.subject,
      html: customerTpl.html,
    });
  } catch (err) {
    customerEmailStatus = "FAILED";
    customerEmailError =
      err instanceof Error ? err.message : "Customer email delivery failed.";
    console.error("[Authgrow Customer Email Error]", customerEmailError);
  }

  // 2. Admin Notification Email (with Reply-To set to visitor email)
  try {
    const adminTpl = buildAdminNotificationEmail(enquiry, settings, siteUrl);
    await smtp.transporter.sendMail({
      from: fromAddress,
      to: settings.adminNotificationEmail || smtp.user,
      replyTo: enquiry.email,
      subject: adminTpl.subject,
      html: adminTpl.html,
    });
  } catch (err) {
    adminEmailStatus = "FAILED";
    adminEmailError =
      err instanceof Error ? err.message : "Admin email delivery failed.";
    console.error("[Authgrow Admin Email Error]", adminEmailError);
  }

  await prisma.enquirySubmission.update({
    where: { id: enquiryId },
    data: {
      customerEmailStatus,
      customerEmailError,
      adminEmailStatus,
      adminEmailError,
    },
  });
}
