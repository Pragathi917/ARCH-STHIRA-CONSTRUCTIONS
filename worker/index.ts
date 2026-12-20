import {
  toIndianTelHref,
  validateInquiry,
  type InquiryPayload,
} from "../src/lib/inquiry";

export interface Env {
  ASSETS: Fetcher;
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
  RESEND_API_BASE?: string;
}

/**
 * Best-effort in-memory rate limiter (5 requests per IP per 10 minutes).
 * Note: state is per Worker isolate and resets on isolate eviction/redeploy.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function apiJson(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

async function handleInquiry(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") {
    return apiJson({ message: "Method not allowed." }, 405, { Allow: "POST" });
  }

  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return apiJson({ message: "Invalid JSON request body." }, 400);
  }

  // Honeypot check: silently succeed without sending
  const website = asString(raw.website).trim();
  if (website.length > 0) {
    return apiJson({ ok: true }, 200);
  }

  // Minimum fill time check (3 seconds)
  const startedAt = typeof raw.startedAt === "number" ? raw.startedAt : 0;
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 3000) {
    return apiJson(
      { message: "Please take a moment to review your details and try again." },
      400
    );
  }

  // Best-effort per-isolate IP rate limiting
  const ip = request.headers.get("CF-Connecting-IP")?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return apiJson(
      {
        message:
          "Too many enquiries were sent recently. Please try again in a few minutes or call us directly.",
      },
      429
    );
  }

  const payload: InquiryPayload = {
    name: asString(raw.name),
    phone: asString(raw.phone),
    requirementType: asString(raw.requirementType),
    plotLocation: asString(raw.plotLocation),
    approximateArea: asString(raw.approximateArea),
    timeline: asString(raw.timeline),
    message: asString(raw.message),
  };

  const errors = validateInquiry(payload);
  if (Object.keys(errors).length > 0) {
    return apiJson(
      { message: "Please check the highlighted fields.", errors },
      400
    );
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  const toEmail = env.INQUIRY_TO_EMAIL?.trim();
  if (!apiKey || !toEmail) {
    return apiJson(
      {
        code: "not_configured",
        message: "Email delivery is not configured on this server.",
      },
      503
    );
  }

  const fromEmail =
    env.INQUIRY_FROM_EMAIL?.trim() ||
    "ARCH STHIRA Website <onboarding@resend.dev>";
  const apiBase = (
    env.RESEND_API_BASE?.trim() || "https://api.resend.com"
  ).replace(/\/+$/, "");

  const trimmed = {
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    requirementType: payload.requirementType.trim(),
    plotLocation: payload.plotLocation.trim(),
    approximateArea: payload.approximateArea.trim(),
    timeline: payload.timeline.trim(),
    message: payload.message.trim(),
  };

  const receivedIst = `${new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  })} IST`;

  const subject = `[ARCH STHIRA] New enquiry: ${trimmed.requirementType} - ${trimmed.name}`;
  const telHref = toIndianTelHref(trimmed.phone);

  const html = `
    <div style="font-family: system-ui, -apple-system, sans-serif; color: #222222; line-height: 1.5; max-width: 600px;">
      <h2 style="color: #1F3D2B; margin-bottom: 16px;">New Website Enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5; font-weight: 600; width: 160px;">Name</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5;">${escapeHtml(trimmed.name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5; font-weight: 600;">Phone</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5;"><a href="${escapeHtml(telHref)}">${escapeHtml(trimmed.phone)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5; font-weight: 600;">Requirement</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5;">${escapeHtml(trimmed.requirementType)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5; font-weight: 600;">Timeline</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5;">${escapeHtml(trimmed.timeline)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5; font-weight: 600;">Plot Location</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5;">${escapeHtml(trimmed.plotLocation)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5; font-weight: 600;">Approximate Area</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5;">${escapeHtml(trimmed.approximateArea)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5; font-weight: 600;">Message</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e5e0d5; white-space: pre-wrap;">${escapeHtml(trimmed.message || "—")}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; font-weight: 600;">Received</td>
          <td style="padding: 8px 12px;">${escapeHtml(receivedIst)}</td>
        </tr>
      </table>
    </div>
  `.trim();

  const text = [
    "New Website Enquiry — ARCH STHIRA",
    `Name: ${trimmed.name}`,
    `Phone: ${trimmed.phone} (${telHref})`,
    `Requirement: ${trimmed.requirementType}`,
    `Timeline: ${trimmed.timeline}`,
    `Plot Location: ${trimmed.plotLocation}`,
    `Approximate Area: ${trimmed.approximateArea}`,
    `Message: ${trimmed.message || "—"}`,
    `Received: ${receivedIst}`,
  ].join("\n");

  try {
    const resendRes = await fetch(`${apiBase}/emails`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        html,
        text,
      }),
    });

    if (!resendRes.ok) {
      console.error(`Resend API error (${resendRes.status})`);
      return apiJson(
        { message: "We could not send your enquiry right now." },
        502
      );
    }

    return apiJson({ ok: true }, 200);
  } catch {
    console.error("Failed to reach Resend API");
    return apiJson(
      { message: "We could not send your enquiry right now." },
      502
    );
  }
}

const worker: ExportedHandler<Env> = {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/inquiry") {
      return handleInquiry(request, env);
    }

    if (pathname.startsWith("/api/")) {
      return apiJson({ message: "Not found." }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
