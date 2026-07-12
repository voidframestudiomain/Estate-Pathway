import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/inquiries — property/contact inquiries.
 * Security: strict validation, length caps, per-IP rate limiting,
 * no reflection of user input in responses.
 * Delivery: forwards to INQUIRY_WEBHOOK_URL if set (Slack/Zapier/CRM),
 * otherwise logs server-side (dev mode).
 */

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60_000;
const hits = new Map<string, { count: number; windowStart: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    if (hits.size > 10_000) hits.clear();
    hits.set(ip, { count: 1, windowStart: now });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+\d][\d\s\-()]{6,19}$/;

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests — try again in a minute" },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid request body" },
        { status: 400 }
      );
    }

    const { name, email, phone, message, propertySlug } = body as {
      name?: unknown;
      email?: unknown;
      phone?: unknown;
      message?: unknown;
      propertySlug?: unknown;
    };

    if (
      typeof name !== "string" || !name.trim() || name.length > 100 ||
      typeof email !== "string" || !EMAIL.test(email) || email.length > 200 ||
      typeof phone !== "string" || !PHONE.test(phone.trim())
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid name, email or phone" },
        { status: 400 }
      );
    }
    if (message !== undefined && (typeof message !== "string" || message.length > 2000)) {
      return NextResponse.json(
        { success: false, error: "Invalid message" },
        { status: 400 }
      );
    }
    if (
      propertySlug !== undefined &&
      (typeof propertySlug !== "string" || !/^[a-z0-9-]{1,100}$/.test(propertySlug))
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid property reference" },
        { status: 400 }
      );
    }

    const inquiry = {
      name: name.trim(),
      email,
      phone: phone.trim(),
      message: typeof message === "string" ? message.trim() : "",
      propertySlug: typeof propertySlug === "string" ? propertySlug : null,
      receivedAt: new Date().toISOString(),
    };

    const webhook = process.env.INQUIRY_WEBHOOK_URL;
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) {
        console.error("Inquiry webhook failed:", res.status);
        return NextResponse.json(
          { success: false, error: "Could not deliver inquiry — try again" },
          { status: 502 }
        );
      }
    } else {
      // Dev fallback — visible in server logs
      console.log("New inquiry:", JSON.stringify(inquiry));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Inquiry API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
