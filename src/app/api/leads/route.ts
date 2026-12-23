import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { sendLeadEmail } from "@/lib/email";
import { saveLeadRecord } from "@/lib/storage";
import {
  checkRateLimit,
  sanitizeText,
  validateLeadFields,
} from "@/lib/validation";
import type { LeadRecord, LeadType } from "@/types/site";

const VALID_TYPES: LeadType[] = ["consultation", "enquiry", "application", "brochure"];

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local";
    if (!checkRateLimit(`leads:${ip}`, 20, 10 * 60 * 1000)) {
      return NextResponse.json(
        { ok: false, error: "Too many submissions. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as Record<string, unknown>;

    // Spam honeypot check
    if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam filter." },
        { status: 400 }
      );
    }

    const rawType = sanitizeText(body.type, 30) as LeadType;
    const type: LeadType = VALID_TYPES.includes(rawType) ? rawType : "enquiry";
    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 40);
    const educationLevel = sanitizeText(body.educationLevel, 100);
    const statusInCountry = sanitizeText(body.statusInCountry, 100);
    const currentLocation = sanitizeText(body.currentLocation, 100);
    const province =
      currentLocation === "Inside Ontario"
        ? "Ontario"
        : currentLocation === "Outside Ontario (within Canada)"
        ? sanitizeText(body.province, 100)
        : "";
    const city =
      currentLocation === "Inside Ontario" ||
      currentLocation === "Outside Ontario (within Canada)"
        ? sanitizeText(body.city, 120)
        : "";
    const interestedProgram = sanitizeText(body.interestedProgram, 160);
    const preferredSlot = sanitizeText(body.preferredSlot, 100);

    const fieldErrors = validateLeadFields({
      type,
      fullName,
      email,
      phone,
      educationLevel,
      statusInCountry,
      currentLocation,
      province,
      city,
      interestedProgram,
      preferredSlot,
    });

    const firstError = Object.values(fieldErrors)[0];
    if (firstError) {
      return NextResponse.json(
        { ok: false, error: firstError, fieldErrors },
        { status: 400 }
      );
    }

    const lead: LeadRecord = {
      id: `TA-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
      type,
      fullName,
      email,
      phone,
      educationLevel: educationLevel || undefined,
      statusInCountry: statusInCountry || undefined,
      currentLocation: currentLocation || undefined,
      province: province || undefined,
      city: city || undefined,
      interestedProgram: interestedProgram || undefined,
      preferredIntake: sanitizeText(body.preferredIntake, 100) || undefined,
      preferredSlot: preferredSlot || undefined,
      message: sanitizeText(body.message, 1500) || undefined,
      utmSource: sanitizeText(body.utmSource, 100) || undefined,
      utmMedium: sanitizeText(body.utmMedium, 100) || undefined,
      utmCampaign: sanitizeText(body.utmCampaign, 100) || undefined,
      utmTerm: sanitizeText(body.utmTerm, 100) || undefined,
      utmContent: sanitizeText(body.utmContent, 100) || undefined,
      landingPage: sanitizeText(body.landingPage, 250) || undefined,
      createdAt: new Date().toISOString(),
    };

    await saveLeadRecord(lead);

    const emailResult = await sendLeadEmail(lead);

    const webhookUrl = process.env.CRM_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(process.env.CRM_WEBHOOK_SECRET
              ? { "x-webhook-secret": process.env.CRM_WEBHOOK_SECRET }
              : {}),
          },
          body: JSON.stringify(lead),
        });
      } catch {
        // Lead is safely saved locally even if optional external webhook fails
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id: lead.id,
        emailed: emailResult.sent,
        emailMessage: emailResult.detail,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
