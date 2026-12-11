import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { saveInquiry } from "@/lib/db";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB payload cap

// Sliding-window rate limiter per IP (5 submissions per 10 minutes)
const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

// Sliding-window rate limiter per email hash (3 submissions per hour)
const EMAIL_WINDOW_MS = 60 * 60 * 1000;
const EMAIL_MAX_REQUESTS = 3;
const emailRequests = new Map<string, number[]>();

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
};

function isSlidingWindowLimited(
  store: Map<string, number[]>,
  key: string,
  windowMs: number,
  maxRequests: number
): boolean {
  const now = Date.now();
  const timestamps = (store.get(key) ?? []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxRequests) {
    store.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  store.set(key, timestamps);
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // Same-origin non-browser or direct tools

  const host = req.headers.get("host");
  try {
    const originHost = new URL(origin).host;
    if (host && originHost === host) return true;

    const configuredSite = process.env.NEXT_PUBLIC_SITE_URL;
    if (configuredSite && originHost === new URL(configuredSite).host) {
      return true;
    }

    if (
      originHost === "globalpulsetechnology.com" ||
      originHost === "www.globalpulsetechnology.com"
    ) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

async function forwardNotifications(payload: {
  referenceId: string;
  name: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  description: string;
  createdAt: string;
}) {
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (resendApiKey && toEmail) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "GlobalPulse Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: payload.email,
          subject: `[${payload.referenceId}] New ${payload.projectType} Inquiry from ${payload.name}`,
          text: [
            `Reference: ${payload.referenceId}`,
            `Name: ${payload.name}`,
            `Email: ${payload.email}`,
            `Company: ${payload.company || "N/A"}`,
            `Project Type: ${payload.projectType}`,
            `Budget Range: ${payload.budgetRange}`,
            `Submitted At: ${payload.createdAt}`,
            "",
            "Project Description:",
            payload.description,
          ].join("\n"),
        }),
      });
    } catch (err) {
      console.error("Resend forwarding error:", err);
    }
  }

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Webhook forwarding error:", err);
    }
  }
}

export async function POST(req: NextRequest) {
  try {
    // 1. Origin / CSRF verification
    if (!isAllowedOrigin(req)) {
      return NextResponse.json(
        { ok: false, error: "Forbidden request origin." },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    // 2. Enforce JSON Content-Type
    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        { ok: false, error: "Content-Type must be application/json." },
        { status: 415, headers: NO_STORE_HEADERS }
      );
    }

    // 3. Enforce payload size limit
    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Request payload too large." },
        { status: 413, headers: NO_STORE_HEADERS }
      );
    }

    // 4. IP Rate limiting
    const ip = getClientIp(req);
    if (
      isSlidingWindowLimited(ipRequests, ip, IP_WINDOW_MS, IP_MAX_REQUESTS)
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many submissions. Please wait a few minutes and try again.",
        },
        { status: 429, headers: NO_STORE_HEADERS }
      );
    }

    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, error: "Request payload too large." },
        { status: 413, headers: NO_STORE_HEADERS }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const parsed = contactSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || "Please check your form inputs.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const data = parsed.data;

    // 5. Anti-bot timing check
    if (
      typeof data.formStartedAt === "number" &&
      Date.now() - data.formStartedAt < 1200
    ) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam protection." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // 6. Per-email rate limiting
    const emailHash = crypto
      .createHash("sha256")
      .update(data.email.toLowerCase())
      .digest("hex")
      .slice(0, 16);
    if (
      isSlidingWindowLimited(
        emailRequests,
        emailHash,
        EMAIL_WINDOW_MS,
        EMAIL_MAX_REQUESTS
      )
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Multiple inquiries from this email were recently received. Please try again later.",
        },
        { status: 429, headers: NO_STORE_HEADERS }
      );
    }

    const cleanName = sanitizeText(data.name);
    const cleanCompany = sanitizeText(data.company || "");
    const cleanDescription = sanitizeText(data.description);

    const referenceId = `GP-${crypto
      .randomBytes(4)
      .toString("hex")
      .toUpperCase()}`;
    const createdAt = new Date().toISOString();
    const ipHash = crypto
      .createHash("sha256")
      .update(ip)
      .digest("hex")
      .slice(0, 16);

    saveInquiry({
      referenceId,
      name: cleanName,
      email: data.email,
      company: cleanCompany,
      projectType: data.projectType,
      budgetRange: data.budgetRange,
      description: cleanDescription,
      ipHash,
      createdAt,
    });

    await forwardNotifications({
      referenceId,
      name: cleanName,
      email: data.email,
      company: cleanCompany,
      projectType: data.projectType,
      budgetRange: data.budgetRange,
      description: cleanDescription,
      createdAt,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Thank you. Your inquiry has been securely received.",
      },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected server error occurred. Please try again later.",
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
