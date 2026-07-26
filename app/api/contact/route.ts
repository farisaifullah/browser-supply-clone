import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(120),
  template: z.string().trim().max(120),
  message: z.string().trim().min(5).max(2000),
  website: z.string().max(0).optional(), // honeypot — harus kosong
});

// Rate limiter in-memory (production: pakai Redis/Upstash, ini reset saat cold start)
const hits = new Map<string, number[]>();
function rateLimited(ip: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= limit) {
    hits.set(ip, arr);
    return true;
  }
  arr.push(now);
  hits.set(ip, arr);
  return false;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip))
    return NextResponse.json(
      { error: "Too many requests. Try again later." },
      { status: 429 },
    );

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (parsed.data.website) return NextResponse.json({ ok: true }); // bot kena honeypot: 200 diam-diam, tidak diproses

  // TODO production: simpan ke DB / kirim email (Resend/SendGrid), secret via env var
  return NextResponse.json({ ok: true });
}
