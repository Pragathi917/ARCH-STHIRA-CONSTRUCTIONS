"use client";

import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";

interface FormValues {
  name: string;
  phone: string;
  requirementType: string;
  plotLocation: string;
  approximateArea: string;
  timeline: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "submitted" }
  | { kind: "mailto-fallback"; mailtoUrl: string }
  | { kind: "error"; message: string };

const TIMELINE_OPTIONS = [
  "Immediate (within 1 month)",
  "1–3 Months",
  "3–6 Months",
  "6+ Months / Exploratory",
];

const INITIAL_VALUES: FormValues = {
  name: "",
  phone: "",
  requirementType: services[0]?.title ?? "Residential Construction",
  plotLocation: "",
  approximateArea: "",
  timeline: TIMELINE_OPTIONS[1],
  message: "",
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  const cleanedPhone = values.phone.replace(/[\s\-()]/g, "");
  if (!cleanedPhone) {
    errors.phone = "Please enter a phone number.";
  } else if (!/^\+?\d{8,15}$/.test(cleanedPhone)) {
    errors.phone = "Please enter a valid phone number (8 to 15 digits).";
  }

  if (!values.requirementType.trim()) {
    errors.requirementType = "Please select a requirement type.";
  }

  if (!values.plotLocation.trim()) {
    errors.plotLocation = "Please enter the plot or site location.";
  }

  if (!values.approximateArea.trim()) {
    errors.approximateArea = "Please enter an approximate area (e.g. 1200 sq ft).";
  }

  return errors;
}

function buildMailtoUrl(values: FormValues): string {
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
 * Reusable project inquiry form with client-side validation.
 * Submits JSON to NEXT_PUBLIC_FORM_ENDPOINT when configured, or falls back
 * to a prefilled mailto: link without faking a server success state.
 */
export function ContactForm({ idPrefix = "contact" }: { idPrefix?: string }) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ kind: "idle" });

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("service");
    if (!param) return;
    const matched = services.find((service) => service.id === param);
    if (!matched) return;

    const rafId = requestAnimationFrame(() => {
      setValues((prev) => ({ ...prev, requirementType: matched.title }));
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ kind: "idle" });
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();

    if (!endpoint) {
      const mailtoUrl = buildMailtoUrl(values);
      setStatus({ kind: "mailto-fallback", mailtoUrl });
      window.location.href = mailtoUrl;
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus({ kind: "submitted" });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus({
        kind: "error",
        message:
          "We could not submit your inquiry right now. Please call or email us directly.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 bg-ivory border border-gold/30 p-6 sm:p-8 rounded-xs"
    >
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
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Other">Other</option>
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
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Share any brief details about your site or requirement..."
          className={`${INPUT_BASE} min-h-24`}
        />
      </div>

      <Button
        type="submit"
        variant="gold"
        disabled={status.kind === "submitting"}
        className="w-full sm:w-auto"
      >
        {status.kind === "submitting" ? "Sending Inquiry..." : "Request a Quote"}
      </Button>

      {status.kind === "submitted" && (
        <div
          role="status"
          className="p-4 border border-forest/30 bg-forest/5 text-sm text-forest"
        >
          Thank you. Your inquiry has been submitted and we will get back to you
          during office hours ({siteConfig.contact.hours}).
        </div>
      )}

      {status.kind === "mailto-fallback" && (
        <div
          role="status"
          className="p-4 border border-gold/50 bg-ivory-dark text-sm text-charcoal space-y-2"
        >
          <p>
            Online form submission is not configured yet, so we opened your
            email app with your inquiry details prefilled to{" "}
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
          className="p-4 border border-red-300 bg-red-50 text-sm text-red-800"
        >
          {status.message}
        </div>
      )}
    </form>
  );
}
