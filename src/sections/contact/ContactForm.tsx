"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import {
  ALLOWED_REQUIREMENT_TYPES,
  TIMELINE_OPTIONS,
  validateInquiry,
  type InquiryErrors,
  type InquiryPayload,
} from "@/lib/inquiry";
import { Button } from "@/components/ui/Button";

type SubmitStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "submitted" }
  | { kind: "mailto-fallback"; mailtoUrl: string }
  | { kind: "error"; message: string };

const INITIAL_VALUES: InquiryPayload = {
  name: "",
  phone: "",
  requirementType: ALLOWED_REQUIREMENT_TYPES[0] ?? "Residential Construction",
  plotLocation: "",
  approximateArea: "",
  timeline: TIMELINE_OPTIONS[1],
  message: "",
};

function buildMailtoUrl(values: InquiryPayload): string {
  const subject = `[${siteConfig.nameUpper}] Project Inquiry: ${values.requirementType} — ${values.name}`;
  const bodyLines = [
    `Inquiry for: ${siteConfig.nameUpper}`,
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Requirement Type: ${values.requirementType}`,
    `Plot Location: ${values.plotLocation}`,
    `Approximate Area: ${values.approximateArea}`,
    `Timeline: ${values.timeline}`,
    values.message.trim() ? `Message: ${values.message.trim()}` : "",
  ].filter(Boolean);

  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}

const INPUT_BASE =
  "w-full min-h-11 px-3.5 py-2.5 bg-ivory border border-gold/45 text-charcoal text-sm rounded-xs focus:outline-2 focus:outline-offset-0 focus:outline-forest placeholder:text-charcoal-muted/60";

/**
 * Reusable project inquiry form with client-side validation, spam guards,
 * and server-side Resend submission via /api/inquiry.
 */
export function ContactForm({ idPrefix = "contact" }: { idPrefix?: string }) {
  const [values, setValues] = useState<InquiryPayload>(INITIAL_VALUES);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ kind: "idle" });
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();

    const param = new URLSearchParams(window.location.search).get("service");
    if (!param) return;
    const matched = services.find((service) => service.id === param);
    if (!matched) return;

    const rafId = requestAnimationFrame(() => {
      setValues((prev) => ({ ...prev, requirementType: matched.title }));
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updateField = <K extends keyof InquiryPayload>(
    field: K,
    value: InquiryPayload[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const submitInquiry = async () => {
    const validationErrors = validateInquiry(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ kind: "idle" });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website,
          startedAt: startedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        errors?: InquiryErrors;
      } | null;

      if (response.ok) {
        setStatus({ kind: "submitted" });
        setValues(INITIAL_VALUES);
        setWebsite("");
        setErrors({});
        startedAtRef.current = Date.now();
        return;
      }

      if (response.status === 404) {
        setStatus({
          kind: "error",
          message:
            "Online form submission is not available in this static preview. Please call or email us directly using the details below.",
        });
        return;
      }

      if (response.status === 503 && data?.code === "not_configured") {
        const mailtoUrl = buildMailtoUrl(values);
        setStatus({ kind: "mailto-fallback", mailtoUrl });
        window.location.href = mailtoUrl;
        return;
      }

      if (response.status === 400 && data?.errors) {
        setErrors(data.errors);
      }

      setStatus({
        kind: "error",
        message:
          data?.message ||
          "We could not send your enquiry right now. Please try again or reach us by phone or email.",
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "We could not send your enquiry right now. Please try again or reach us by phone or email.",
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitInquiry();
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-5 bg-ivory border border-gold/30 p-6 sm:p-8 rounded-xs"
    >
      {/* Visually hidden honeypot field for spam protection */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
      >
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs uppercase tracking-[0.15em] text-forest font-medium mb-1.5"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            placeholder="Your full name"
            className={INPUT_BASE}
          />
          {errors.name && (
            <p
              id={`${idPrefix}-name-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-700"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs uppercase tracking-[0.15em] text-forest font-medium mb-1.5"
          >
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
            placeholder="+91 9XXXXXXXXX"
            className={INPUT_BASE}
          />
          {errors.phone && (
            <p
              id={`${idPrefix}-phone-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-700"
            >
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-requirement`}
            className="block text-xs uppercase tracking-[0.15em] text-forest font-medium mb-1.5"
          >
            Requirement Type <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${idPrefix}-requirement`}
            name="requirementType"
            value={values.requirementType}
            onChange={(e) => updateField("requirementType", e.target.value)}
            aria-invalid={Boolean(errors.requirementType)}
            aria-describedby={
              errors.requirementType
                ? `${idPrefix}-requirement-error`
                : undefined
            }
            className={INPUT_BASE}
          >
            {ALLOWED_REQUIREMENT_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.requirementType && (
            <p
              id={`${idPrefix}-requirement-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-700"
            >
              {errors.requirementType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-timeline`}
            className="block text-xs uppercase tracking-[0.15em] text-forest font-medium mb-1.5"
          >
            Expected Timeline
          </label>
          <select
            id={`${idPrefix}-timeline`}
            name="timeline"
            value={values.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            className={INPUT_BASE}
          >
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-location`}
            className="block text-xs uppercase tracking-[0.15em] text-forest font-medium mb-1.5"
          >
            Plot / Site Location <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-location`}
            name="plotLocation"
            type="text"
            required
            maxLength={120}
            value={values.plotLocation}
            onChange={(e) => updateField("plotLocation", e.target.value)}
            aria-invalid={Boolean(errors.plotLocation)}
            aria-describedby={
              errors.plotLocation ? `${idPrefix}-location-error` : undefined
            }
            placeholder="e.g. Vijayanagar, Mysore"
            className={INPUT_BASE}
          />
          {errors.plotLocation && (
            <p
              id={`${idPrefix}-location-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-700"
            >
              {errors.plotLocation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-area`}
            className="block text-xs uppercase tracking-[0.15em] text-forest font-medium mb-1.5"
          >
            Approximate Area <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${idPrefix}-area`}
            name="approximateArea"
            type="text"
            required
            maxLength={60}
            value={values.approximateArea}
            onChange={(e) => updateField("approximateArea", e.target.value)}
            aria-invalid={Boolean(errors.approximateArea)}
            aria-describedby={
              errors.approximateArea ? `${idPrefix}-area-error` : undefined
            }
            placeholder="e.g. 30x40 ft / 1,200 sq ft"
            className={INPUT_BASE}
          />
          {errors.approximateArea && (
            <p
              id={`${idPrefix}-area-error`}
              role="alert"
              className="mt-1.5 text-xs text-red-700"
            >
              {errors.approximateArea}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-xs uppercase tracking-[0.15em] text-forest font-medium mb-1.5"
        >
          Message (Optional)
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          maxLength={1000}
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? `${idPrefix}-message-error` : undefined
          }
          placeholder="Share any brief details about your site or requirement..."
          className={`${INPUT_BASE} min-h-24`}
        />
        {errors.message && (
          <p
            id={`${idPrefix}-message-error`}
            role="alert"
            className="mt-1.5 text-xs text-red-700"
          >
            {errors.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="gold"
        disabled={status.kind === "submitting"}
        className="w-full sm:w-auto"
      >
        {status.kind === "submitting" ? "Sending..." : "Request a Quote"}
      </Button>

      <p className="text-xs text-charcoal-muted">
        By submitting this form you agree to our{" "}
        <Link
          href="/privacy"
          className="min-h-11 inline-flex items-center text-forest underline underline-offset-4 hover:text-gold-dark"
        >
          Privacy Policy
        </Link>
        .
      </p>

      {status.kind === "submitted" && (
        <div
          role="status"
          className="p-4 border border-forest/30 bg-forest/5 text-sm text-forest space-y-2.5"
        >
          <p className="font-medium">
            Thank you. We have received your enquiry and will contact you soon.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <span className="text-charcoal-muted">Or call us directly:</span>
            {siteConfig.contact.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="font-medium text-forest underline underline-offset-4 hover:text-gold-dark"
              >
                {phone.display}
              </a>
            ))}
          </div>
        </div>
      )}

      {status.kind === "mailto-fallback" && (
        <div
          role="status"
          className="p-4 border border-gold/50 bg-ivory-dark text-sm text-charcoal space-y-2"
        >
          <p>
            Direct email delivery is not configured in this environment, so we
            opened your email app with your enquiry details prefilled to{" "}
            <span className="font-medium">{siteConfig.contact.email}</span>.
          </p>
          <p>
            If your email app did not open automatically,{" "}
            <a
              href={status.mailtoUrl}
              className="text-forest underline underline-offset-4 font-medium"
            >
              click here to open the prefilled email
            </a>
            .
          </p>
        </div>
      )}

      {status.kind === "error" && (
        <div
          role="alert"
          className="p-4 border border-red-300 bg-red-50 text-sm text-red-900 space-y-3"
        >
          <p>{status.message}</p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                void submitInquiry();
              }}
              className="min-h-9 px-3 py-1.5 text-xs uppercase tracking-[0.15em] font-medium border border-red-400 bg-white text-red-900 hover:bg-red-100 rounded-xs cursor-pointer"
            >
              Retry
            </button>
            <a
              href={siteConfig.contact.emailHref}
              className="text-xs underline underline-offset-4 text-red-900"
            >
              {siteConfig.contact.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {siteConfig.contact.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="underline underline-offset-4 text-red-900"
              >
                {phone.display}
              </a>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
