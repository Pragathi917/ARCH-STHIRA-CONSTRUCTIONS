import { services } from "../data/services";

export const TIMELINE_OPTIONS = [
  "Immediate (within 1 month)",
  "1–3 Months",
  "3–6 Months",
  "6+ Months / Exploratory",
] as const;

export const ALLOWED_REQUIREMENT_TYPES = [
  ...services.map((s) => s.title),
  "Other",
] as const;

export interface InquiryPayload {
  name: string;
  phone: string;
  requirementType: string;
  plotLocation: string;
  approximateArea: string;
  timeline: string;
  message: string;
}

export type InquiryErrors = Partial<Record<keyof InquiryPayload, string>>;

/**
 * Strips spaces, dashes, and parentheses, then checks for a valid 10-digit
 * Indian phone number with optional +91 or leading 0.
 */
export function isValidIndianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  return /^(?:\+91|0)?\d{10}$/.test(cleaned);
}

/**
 * Normalizes a validated Indian phone number to +91XXXXXXXXXX for tel: links.
 */
export function toIndianTelHref(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(-10);
  return `tel:+91${digits}`;
}

export function validateInquiry(values: InquiryPayload): InquiryErrors {
  const errors: InquiryErrors = {};

  const name = values.name.trim();
  if (name.length < 2 || name.length > 80) {
    errors.name = "Please enter your name (2 to 80 characters).";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (!isValidIndianPhone(values.phone)) {
    errors.phone =
      "Please enter a valid 10-digit Indian phone number (optional +91 or 0).";
  }

  if (
    !(ALLOWED_REQUIREMENT_TYPES as readonly string[]).includes(
      values.requirementType
    )
  ) {
    errors.requirementType = "Please select a valid requirement type.";
  }

  if (!(TIMELINE_OPTIONS as readonly string[]).includes(values.timeline)) {
    errors.timeline = "Please select a valid timeline.";
  }

  const plotLocation = values.plotLocation.trim();
  if (!plotLocation) {
    errors.plotLocation = "Please enter the plot or site location.";
  } else if (plotLocation.length > 120) {
    errors.plotLocation = "Plot location must be 120 characters or fewer.";
  }

  const approximateArea = values.approximateArea.trim();
  if (!approximateArea) {
    errors.approximateArea =
      "Please enter an approximate area (e.g. 1200 sq ft).";
  } else if (approximateArea.length > 60) {
    errors.approximateArea = "Approximate area must be 60 characters or fewer.";
  }

  if (values.message.trim().length > 1000) {
    errors.message = "Message must be 1000 characters or fewer.";
  }

  return errors;
}
