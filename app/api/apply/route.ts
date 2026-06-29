import { NextRequest, NextResponse } from "next/server";
import { applySchema, contactSchema } from "@/lib/schema";
import { appendLead, appendContact } from "@/lib/sheets";
import { sendLeadEmail, sendContactEmail } from "@/lib/email";
import { clearCache as clearAvailabilityCache } from "@/lib/availabilityCache";

const rateMap = new Map<string, { count: number; reset: number }>();

function checkRate(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.reset) {
    rateMap.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count++;
  return true;
}

function getIp(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

function getMeta(req: NextRequest) {
  return {
    referer: req.headers.get("x-traffic-source") ?? req.headers.get("referer") ?? "Direct",
    landingPage: req.headers.get("x-landing-page") ?? "",
  };
}

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  if (!checkRate(ip)) {
    return NextResponse.json({ error: "Too many requests. Please wait a moment and try again." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const meta = getMeta(req);
  const raw = body as Record<string, unknown>;

  if (raw?.type === "contact") {
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
    }
    if (parsed.data._honeypot) return NextResponse.json({ ok: true });
    await appendContact(parsed.data, meta);
    sendContactEmail(parsed.data, meta).catch((e) => console.error("[email] contact notification failed:", e));
    return NextResponse.json({ ok: true });
  }

  const parsed = applySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }
  if (parsed.data._honeypot) return NextResponse.json({ ok: true });
  await appendLead(parsed.data, meta);
  sendLeadEmail(parsed.data, meta).catch((e) => console.error("[email] lead notification failed:", e));
  if (parsed.data.featuredLocations.length > 0) clearAvailabilityCache();
  return NextResponse.json({ ok: true });
}
