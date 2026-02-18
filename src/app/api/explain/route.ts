import { NextRequest, NextResponse } from "next/server";
import { generateAnalogies } from "@/lib/claude";

/* ── Rate limiter: 10 requests per IP per minute ────────────────── */

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now > entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

// Prune stale entries every 5 minutes to prevent memory leaks
setInterval(() => {
  const now = Date.now();
  hits.forEach((entry, ip) => {
    if (now > entry.resetAt) hits.delete(ip);
  });
}, 5 * 60_000).unref?.();

/* ── Sanitisation helpers ───────────────────────────────────────── */

const CONCEPT_MAX = 200;
const CONTEXT_MAX = 500;

function stripHtml(str: string): string {
  return str.replace(/<[^>]*>/g, "");
}

function sanitize(raw: string, maxLen: number): string {
  return stripHtml(raw).trim().slice(0, maxLen);
}

/* ── Route handler ──────────────────────────────────────────────── */

export async function POST(request: NextRequest) {
  /* Rate limit */
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 },
    );
  }

  try {
    const body = await request.json();
    const { concept: rawConcept, context: rawContext } = body;

    if (!rawConcept || typeof rawConcept !== "string" || !rawConcept.trim()) {
      return NextResponse.json(
        { error: "A concept is required." },
        { status: 400 },
      );
    }

    if (rawContext !== undefined && typeof rawContext !== "string") {
      return NextResponse.json(
        { error: "Context must be a string." },
        { status: 400 },
      );
    }

    const concept = sanitize(rawConcept, CONCEPT_MAX);
    const context = rawContext ? sanitize(rawContext, CONTEXT_MAX) : undefined;

    if (!concept) {
      return NextResponse.json(
        { error: "A concept is required." },
        { status: 400 },
      );
    }

    const data = await generateAnalogies(concept, context || undefined);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Explain API error:", error);

    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json(
        { error: "Request timed out. Please try again." },
        { status: 504 },
      );
    }

    return NextResponse.json(
      { error: "Failed to generate analogies. Please try again." },
      { status: 500 },
    );
  }
}
