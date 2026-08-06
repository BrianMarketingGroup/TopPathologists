import sgMail from "@sendgrid/mail";
import type { ApplyFormData, ContactFormData } from "./schema";
import { calculateQuoteLegacy, formatCurrency } from "./pricing";
import { siteConfig } from "@/site.config";

const {
  fromEmail: FROM_EMAIL,
  fromName: FROM_NAME,
  replyTo: REPLY_TO,
  testEmail: TEST_EMAIL,
  recipients: NOTIFICATION_EMAILS,
} = siteConfig.notifications;

function recipients(submitterEmail: string): string[] {
  return submitterEmail.toLowerCase() === TEST_EMAIL.toLowerCase()
    ? [TEST_EMAIL]
    : [...NOTIFICATION_EMAILS];
}

function isConfigured(): boolean {
  return Boolean(process.env.SENDGRID_API_KEY);
}

function init() {
  if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  }
}

export async function sendLeadEmail(
  data: ApplyFormData,
  meta: { referer: string; landingPage: string },
): Promise<void> {
  if (!isConfigured()) {
    console.log("[email] Skipping — SendGrid not configured.", { practiceName: data.practiceName });
    return;
  }
  init();

  const quote = calculateQuoteLegacy({ locations: data.locations, featuredLocations: data.featuredLocations });
  const divider = "─".repeat(52);

  const text = `
New listing application received on ${siteConfig.name}

SOURCE
Traffic Source:  ${meta.referer || "direct"}
Landing Page:    ${meta.landingPage || "/apply"}
Submitted:       ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })} ET

PRACTICE DETAILS
Practice Name:   ${data.practiceName}
Practice Type:   ${data.practiceType}
Location:        ${data.practiceCity}, ${data.practiceState}
Website:         ${data.website || "—"}
Phone:           ${data.ownerPhone}
Email:           ${data.ownerEmail}
Years in Practice: ${data.yearsInPractice || "—"}
Board Certified: ${data.boardCertified ? "Yes" : "No"}

SPECIALTIES
${data.specialties.map((s) => `  • ${s}`).join("\n")}

CITIES (${data.locations.length})
${data.locations.map((l) => `  ${l.city}, ${l.state}`).join("\n")}

FEATURED LISTING (${data.featuredLocations.length} of ${data.locations.length} cities)
${data.featuredLocations.length > 0 ? data.featuredLocations.map((k) => `  ★ ${k.replace("|", ", ")}`).join("\n") : "  None selected"}

INSURANCE ACCEPTED
${data.insuranceAccepted || "—"}

DESCRIPTION
${data.description || "—"}

CONTACT
Name:   ${data.contactFirstName} ${data.contactLastName}${data.contactTitle ? ` (${data.contactTitle})` : ""}
Email:  ${data.email}
Phone:  ${data.contactPhone}

ITEMIZED QUOTE — 12-month term, pay once
${divider}
${quote.lineItems.map((li) => `${li.label}: ${formatCurrency(li.amount)}`).join("\n")}
${divider}
TOTAL:  ${formatCurrency(quote.total)}
${divider}

NOTES
${data.notes || "—"}
`.trim();

  await sgMail.send({
    to: recipients(data.email),
    from: { email: FROM_EMAIL, name: FROM_NAME },
    replyTo: { email: REPLY_TO, name: FROM_NAME },
    subject: `New Application: ${data.practiceName} — ${data.practiceCity}, ${data.practiceState}`,
    text,
  });
}

export async function sendContactEmail(
  data: ContactFormData,
  meta: { referer: string; landingPage: string },
): Promise<void> {
  if (!isConfigured()) {
    console.log("[email] Skipping — SendGrid not configured.", { email: data.email });
    return;
  }
  init();

  const text = `
New inquiry from ${siteConfig.name}

SOURCE
Traffic Source:  ${meta.referer || "direct"}
Landing Page:    ${meta.landingPage || "/contact"}
Submitted:       ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })} ET

CONTACT
Name:    ${data.firstName} ${data.lastName}
Email:   ${data.email}
Phone:   ${data.phone || "—"}

Message:
${data.message}
`.trim();

  await sgMail.send({
    to: recipients(data.email),
    from: { email: FROM_EMAIL, name: FROM_NAME },
    replyTo: { email: REPLY_TO, name: FROM_NAME },
    subject: `Contact Inquiry: ${data.firstName} ${data.lastName}`,
    text,
  });
}
