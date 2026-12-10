import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { saveInquiry } from "@/lib/db";

// Simple sliding-window rate limiter per IP (5 submissions per 10 minutes)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "unknown";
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
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many submissions. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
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
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Anti-bot timing check: reject submissions completed faster than 1.2 seconds
    if (
      typeof data.formStartedAt === "number" &&
      Date.now() - data.formStartedAt < 1200
    ) {
      return NextResponse.json(
        { ok: false, error: "Submission rejected by spam protection." },
        { status: 400 }
      );
    }

    const referenceId = `GP-${crypto
      .randomBytes(4)
      .toString("hex")
      .toUpperCase()}`;
    const createdAt = new Date().toISOString();
    const ipHash = crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16);

    saveInquiry({
      referenceId,
      name: data.name,
      email: data.email,
      company: data.company || "",
      projectType: data.projectType,
      budgetRange: data.budgetRange,
      description: data.description,
      ipHash,
      createdAt,
    });

    await forwardNotifications({
      referenceId,
      name: data.name,
      email: data.email,
      company: data.company || "",
      projectType: data.projectType,
      budgetRange: data.budgetRange,
      description: data.description,
      createdAt,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message: "Thank you. Your inquiry has been securely received.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected server error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
