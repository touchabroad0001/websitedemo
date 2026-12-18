"use client";

export interface UtmParams {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingPage?: string;
}

const UTM_STORAGE_KEY = "ta_utm_params";
export const CONSENT_STORAGE_KEY = "ta_tracking_consent";

export function captureUtmParams(): UtmParams {
  if (typeof window === "undefined") return {};
  const url = new URL(window.location.href);
  const incoming: UtmParams = {
    utmSource: url.searchParams.get("utm_source") || undefined,
    utmMedium: url.searchParams.get("utm_medium") || undefined,
    utmCampaign: url.searchParams.get("utm_campaign") || undefined,
    utmTerm: url.searchParams.get("utm_term") || undefined,
    utmContent: url.searchParams.get("utm_content") || undefined,
    landingPage: url.pathname + url.search,
  };

  const hasNewUtm =
    incoming.utmSource ||
    incoming.utmMedium ||
    incoming.utmCampaign ||
    incoming.utmTerm ||
    incoming.utmContent;

  try {
    if (hasNewUtm) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(incoming));
      return incoming;
    }
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (stored) {
      return {
        ...(JSON.parse(stored) as UtmParams),
        landingPage: incoming.landingPage,
      };
    }
  } catch {
    // Ignore storage access errors in private browsing
  }

  return incoming;
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

export function trackConversionEvent(
  eventName:
    | "consultation_requested"
    | "course_enquiry_submitted"
    | "application_submitted"
    | "brochure_downloaded"
    | "contact_button_clicked",
  details: Record<string, string | undefined> = {}
): void {
  if (typeof window === "undefined" || !hasAnalyticsConsent()) return;

  const w = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };

  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: eventName, ...details });
  }
  if (typeof w.gtag === "function") {
    w.gtag("event", eventName, details);
  }
  if (typeof w.fbq === "function") {
    w.fbq("trackCustom", eventName, details);
  }
}
