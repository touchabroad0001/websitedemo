const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, limit = 15, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);
  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) {
    return false;
  }
  entry.count += 1;
  return true;
}

export const ALLOWED_LOCATIONS = [
  "Inside Ontario",
  "Outside Ontario (within Canada)",
  "Outside Canada",
] as const;

export function isValidFullName(name: string): boolean {
  const trimmed = name.trim();
  if (trimmed.length < 2 || trimmed.length > 120) return false;
  const letters = trimmed.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) ?? [];
  return letters.length >= 2 && !/^[\d\s\-'.]+$/.test(trimmed);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 160 || trimmed.includes("..")) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!/^[\d\s()+-]{10,25}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/[^\d]/g, "");
  if (digits.length < 10 || digits.length > 15) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  return true;
}

export function isValidCity(city: string): boolean {
  const trimmed = city.trim();
  if (trimmed.length < 2 || trimmed.length > 80) return false;
  const letters = trimmed.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) ?? [];
  return letters.length >= 2 && !/\d/.test(trimmed);
}

export interface LeadValidationInput {
  type: string;
  fullName: string;
  email: string;
  phone: string;
  educationLevel: string;
  statusInCountry: string;
  currentLocation: string;
  province: string;
  city: string;
  interestedProgram: string;
  preferredSlot: string;
}

export type LeadFieldErrors = Partial<Record<keyof LeadValidationInput, string>>;

/** Validates all required enquiry and consultation fields uniformly across client and API. */
export function validateLeadFields(input: LeadValidationInput): LeadFieldErrors {
  const errors: LeadFieldErrors = {};

  if (!isValidFullName(input.fullName)) {
    errors.fullName = "Please enter your full name (at least 2 letters).";
  }
  if (!isValidEmail(input.email)) {
    errors.email = "Please enter a valid email address (e.g., name@domain.com).";
  }
  if (!isValidPhone(input.phone)) {
    errors.phone = "Please enter a valid 10 to 15 digit phone or WhatsApp number.";
  }
  if (input.city.trim() && !isValidCity(input.city)) {
    errors.city = "Please enter a valid city name (letters only, at least 2 characters).";
  }

  return errors;
}

export function sanitizeText(value: unknown, maxLength = 1000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}
