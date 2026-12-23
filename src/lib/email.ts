import type { LeadRecord } from "@/types/site";

export interface EmailDispatchResult {
  sent: boolean;
  provider?: "resend";
  detail?: string;
}

const DEFAULT_TO_EMAIL = process.env.LEAD_TO_EMAIL || "Touchofferletter16@gmail.com";
const DEFAULT_FROM_EMAIL =
  process.env.LEAD_FROM_EMAIL || "Touch Abroad Website <onboarding@resend.dev>";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildLeadText(lead: LeadRecord): string {
  return [
    `Reference: ${lead.id}`,
    `Inquiry Type: ${lead.type}`,
    `Full Name: ${lead.fullName}`,
    `Email: ${lead.email}`,
    `Phone / WhatsApp: ${lead.phone}`,
    lead.interestedProgram ? `Interested Program: ${lead.interestedProgram}` : "",
    lead.educationLevel ? `Current Education Level: ${lead.educationLevel}` : "",
    lead.statusInCountry ? `Status in Canada / Origin: ${lead.statusInCountry}` : "",
    lead.currentLocation ? `Current Location: ${lead.currentLocation}` : "",
    lead.province ? `Province: ${lead.province}` : "",
    lead.city ? `City: ${lead.city}` : "",
    lead.preferredSlot ? `Preferred Consultation Time: ${lead.preferredSlot}` : "",
    lead.message ? `Message:\n${lead.message}` : "",
    lead.landingPage ? `Landing Page: ${lead.landingPage}` : "",
    `Submitted At: ${lead.createdAt}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function buildLeadHtml(lead: LeadRecord): string {
  const rows: Array<[string, string | undefined]> = [
    ["Reference", lead.id],
    ["Inquiry Type", lead.type],
    ["Full Name", lead.fullName],
    ["Email", lead.email],
    ["Phone / WhatsApp", lead.phone],
    ["Interested Program", lead.interestedProgram],
    ["Current Education Level", lead.educationLevel],
    ["Status in Canada / Origin", lead.statusInCountry],
    ["Current Location", lead.currentLocation],
    ["Province", lead.province],
    ["City", lead.city],
    ["Preferred Consultation Time", lead.preferredSlot],
    ["Message", lead.message],
    ["Landing Page", lead.landingPage],
    ["Submitted At", lead.createdAt],
  ];

  const rowHtml = rows
    .filter(([, value]) => Boolean(value))
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;color:#08265c;background:#f5f8ff;vertical-align:top;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;color:#050f24;white-space:pre-line;">${escapeHtml(
          value || ""
        )}</td></tr>`
    )
    .join("");

  return `<div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;">
    <h2 style="color:#08265c;margin-bottom:4px;">New Touch Abroad Inquiry (${escapeHtml(
      lead.id
    )})</h2>
    <p style="color:#64748b;font-size:13px;margin-top:0;">Reply directly to this email to reach ${escapeHtml(
      lead.fullName
    )}.</p>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">${rowHtml}</table>
  </div>`;
}

export async function sendLeadEmail(lead: LeadRecord): Promise<EmailDispatchResult> {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return {
      sent: false,
      detail: "Server RESEND_API_KEY not configured; falling back to browser delivery.",
    };
  }

  const subject = `New Touch Abroad ${lead.type} — ${lead.fullName} (${lead.id})`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: DEFAULT_FROM_EMAIL,
        to: [DEFAULT_TO_EMAIL],
        reply_to: lead.email,
        subject,
        text: buildLeadText(lead),
        html: buildLeadHtml(lead),
      }),
    });

    if (res.ok) {
      return { sent: true, provider: "resend" };
    }
    const errBody = await res.text();
    return {
      sent: false,
      provider: "resend",
      detail: `Resend API returned HTTP ${res.status}: ${errBody.slice(0, 200)}`,
    };
  } catch (err) {
    return {
      sent: false,
      provider: "resend",
      detail: err instanceof Error ? err.message : "Failed to reach Resend API.",
    };
  } finally {
    clearTimeout(timer);
  }
}
