import type { PublicWebsiteSettings } from "./data-service";

export function escapeHtml(unsafe: string | null | undefined): string {
  if (!unsafe) return "";
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export interface EnquiryEmailData {
  referenceId: string;
  kind: "general" | "distributor";
  name: string;
  email: string;
  phone: string;
  companyName?: string | null;
  city?: string | null;
  state?: string | null;
  businessType?: string | null;
  enquiryType?: string | null;
  productInterest?: string | null;
  message: string;
  submittedAt: Date;
}

export function buildCustomerConfirmationEmail(
  enquiry: EnquiryEmailData,
  settings: PublicWebsiteSettings,
  siteUrl: string
): { subject: string; html: string } {
  const safeName = escapeHtml(enquiry.name);
  const safeRef = escapeHtml(enquiry.referenceId);
  const safeSiteName = escapeHtml(settings.siteName);
  const safeTagline = escapeHtml(settings.tagline);
  const safePhone = escapeHtml(settings.contactPhone);
  const safeEmail = escapeHtml(settings.businessEmail);
  const safeAddress = escapeHtml(settings.businessAddress);
  const logoUrl = `${siteUrl.replace(/\/+$/, "")}/images/authgrow-logo.jpg`;

  const subject = `Your Enquiry Has Been Received – ${settings.siteName}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#EDF3EA;font-family:Arial,Helvetica,sans-serif;color:#202C25;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#EDF3EA;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #D6DED5;">
          <!-- Header -->
          <tr>
            <td style="background-color:#123D2B;padding:24px 28px;border-bottom:3px solid #36945D;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="56" valign="middle">
                    <img src="${logoUrl}" alt="${safeSiteName}" width="48" height="48" style="display:block;border-radius:8px;background-color:#FFFFFF;padding:2px;border:1px solid #D9AE55;" />
                  </td>
                  <td style="padding-left:14px;" valign="middle">
                    <div style="font-size:18px;font-weight:bold;color:#FFFFFF;letter-spacing:-0.01em;">${safeSiteName}</div>
                    <div style="font-size:12px;color:#E8B94F;text-transform:uppercase;letter-spacing:0.1em;margin-top:3px;">${safeTagline}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:30px 28px;">
              <p style="margin:0 0 14px 0;font-size:16px;font-weight:bold;color:#123D2B;">Dear ${safeName},</p>
              <p style="margin:0 0 18px 0;font-size:15px;line-height:1.65;color:#202C25;">
                Thank you for contacting <strong>${safeSiteName}</strong>. We have successfully received your enquiry and logged it with our veterinary and corporate support team.
              </p>

              <!-- Reference Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#EDF3EA;border:1px solid #BAC8BA;border-radius:8px;margin-bottom:20px;">
                <tr>
                  <td style="padding:16px 20px;">
                    <div style="font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:0.12em;color:#174B35;">Enquiry Reference Number</div>
                    <div style="font-size:20px;font-weight:bold;color:#123D2B;margin-top:4px;">${safeRef}</div>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 18px 0;font-size:14.5px;line-height:1.65;color:#202C25;">
                Our team will review your requirements and get back to you shortly. If you need to follow up, please quote your reference number above.
              </p>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="border-radius:7px;background-color:#36945D;">
                    <a href="${escapeHtml(siteUrl)}/products" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:bold;color:#FFFFFF;text-decoration:none;">Explore Our Product Range</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#0D2C20;padding:22px 28px;color:#DDE8DF;font-size:12.5px;line-height:1.6;">
              <div style="font-weight:bold;color:#FFFFFF;margin-bottom:6px;">${safeSiteName}</div>
              <div>${safeAddress}</div>
              <div style="margin-top:6px;">
                Phone: <a href="tel:${safePhone.replace(/[^\d+]/g, "")}" style="color:#E8B94F;text-decoration:none;">${safePhone}</a>
                &nbsp;|&nbsp;
                Email: <a href="mailto:${safeEmail}" style="color:#E8B94F;text-decoration:none;">${safeEmail}</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html };
}

export function buildAdminNotificationEmail(
  enquiry: EnquiryEmailData,
  settings: PublicWebsiteSettings,
  siteUrl: string
): { subject: string; html: string } {
  const safeName = escapeHtml(enquiry.name);
  const safeRef = escapeHtml(enquiry.referenceId);
  const safeSiteName = escapeHtml(settings.siteName);
  const logoUrl = `${siteUrl.replace(/\/+$/, "")}/images/authgrow-logo.jpg`;
  const adminUrl = `${siteUrl.replace(/\/+$/, "")}/admin`;
  const formattedDate = enquiry.submittedAt.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const subject = `New Website Enquiry Received – ${enquiry.name} – ${enquiry.referenceId}`;

  const rows: { label: string; value: string }[] = [
    { label: "Reference ID", value: safeRef },
    { label: "Submitted On", value: escapeHtml(formattedDate) },
    {
      label: "Form Source",
      value:
        enquiry.kind === "distributor"
          ? "Distributor Partnership Form"
          : "Corporate / Product Enquiry Form",
    },
    { label: "Customer Name", value: safeName },
    { label: "Email Address", value: escapeHtml(enquiry.email) },
    { label: "Phone Number", value: escapeHtml(enquiry.phone) },
  ];

  if (enquiry.companyName) {
    rows.push({ label: "Company / Firm", value: escapeHtml(enquiry.companyName) });
  }
  if (enquiry.enquiryType) {
    rows.push({ label: "Enquiry Type", value: escapeHtml(enquiry.enquiryType) });
  }
  if (enquiry.productInterest) {
    rows.push({
      label: "Selected Product",
      value: escapeHtml(enquiry.productInterest),
    });
  }
  if (enquiry.businessType) {
    rows.push({ label: "Business Type", value: escapeHtml(enquiry.businessType) });
  }
  if (enquiry.city || enquiry.state) {
    rows.push({
      label: "Location",
      value: escapeHtml([enquiry.city, enquiry.state].filter(Boolean).join(", ")),
    });
  }

  const tableRowsHtml = rows
    .map(
      (r) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #E5EAE4;width:36%;font-size:13px;font-weight:bold;color:#174B35;background-color:#FCFDF9;vertical-align:top;">${r.label}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #E5EAE4;font-size:14px;color:#202C25;vertical-align:top;">${r.value}</td>
      </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#EDF3EA;font-family:Arial,Helvetica,sans-serif;color:#202C25;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#EDF3EA;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px;width:100%;background-color:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #D6DED5;">
          <!-- Header -->
          <tr>
            <td style="background-color:#123D2B;padding:22px 28px;border-bottom:3px solid #E8B94F;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="52" valign="middle">
                    <img src="${logoUrl}" alt="${safeSiteName}" width="44" height="44" style="display:block;border-radius:8px;background-color:#FFFFFF;padding:2px;" />
                  </td>
                  <td style="padding-left:14px;" valign="middle">
                    <div style="font-size:11px;font-weight:bold;color:#E8B94F;text-transform:uppercase;letter-spacing:0.12em;">New Website Enquiry</div>
                    <div style="font-size:18px;font-weight:bold;color:#FFFFFF;margin-top:2px;">${safeSiteName} – Admin Alert</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Details Table -->
          <tr>
            <td style="padding:26px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #D6DED5;border-radius:8px;overflow:hidden;margin-bottom:20px;">
                ${tableRowsHtml}
              </table>

              <div style="font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.1em;color:#174B35;margin-bottom:8px;">Complete Customer Message</div>
              <div style="background-color:#EDF3EA;border:1px solid #BAC8BA;border-radius:8px;padding:16px;font-size:14.5px;line-height:1.65;color:#202C25;white-space:pre-wrap;">${escapeHtml(enquiry.message)}</div>

              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:22px;">
                <tr>
                  <td style="border-radius:7px;background-color:#36945D;">
                    <a href="${escapeHtml(adminUrl)}" style="display:inline-block;padding:12px 22px;font-size:14px;font-weight:bold;color:#FFFFFF;text-decoration:none;">View Enquiry in Admin Dashboard</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#FCFDF9;padding:16px 28px;border-top:1px solid #E5EAE4;font-size:12px;color:#5E6C62;">
              Reply directly to this email to respond to <strong>${safeName}</strong> (${escapeHtml(enquiry.email)}).
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html };
}
