import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(120),
  template: z.string().trim().max(120),
  message: z.string().trim().min(5).max(2000),
  website: z.string().max(0).optional(),
});

// rate limiter in-memory (production: Redis/Upstash — ini reset saat cold start)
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

// escape biar isi form gak bisa nge-inject HTML email
const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

type Data = z.infer<typeof schema>;

function emailHtml(d: Data) {
  return `<!doctype html><html><head><meta charset="utf-8"></head>
<body style="margin:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <div style="max-width:560px;margin:0 auto;padding:32px 16px;">
    <div style="background:#ffffff;border:1px solid #e7e7ea;border-radius:16px;overflow:hidden;">
      <div style="padding:24px 28px;border-bottom:1px solid #f0f0f2;">
        <div style="font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#5b5bef;">New contact message</div>
        <div style="margin-top:6px;font-size:20px;font-weight:700;color:#0a0a0a;">${esc(d.firstName)} ${esc(d.lastName)}</div>
        <div style="margin-top:2px;font-size:13px;color:#6b7280;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${esc(d.email)}</div>
      </div>
      <div style="padding:24px 28px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;">Template</div>
        <div style="margin-top:4px;font-size:14px;color:#0a0a0a;">${esc(d.template)}</div>
        <div style="margin-top:18px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#9ca3af;">Message</div>
        <div style="margin-top:6px;background:#f7f7f8;border:1px solid #ececef;border-radius:10px;padding:14px 16px;font-size:14px;line-height:1.6;color:#1f2937;white-space:pre-wrap;">${esc(d.message)}</div>
      </div>
      <div style="padding:16px 28px;background:#fafafb;border-top:1px solid #f0f0f2;font-size:12px;color:#9ca3af;">Sent via browser.supply contact form &middot; reply directly to ${esc(d.email)}</div>
    </div>
  </div>
</body></html>`;
}

function emailText(d: Data) {
  return [
    "New contact message — Browser.supply",
    "",
    `Name: ${d.firstName} ${d.lastName}`,
    `Email: ${d.email}`,
    `Template: ${d.template}`,
    "",
    "Message:",
    d.message,
  ].join("\n");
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
  if (parsed.data.website) return NextResponse.json({ ok: true }); // honeypot: buang bot diam-diam

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: true }); // no-mailer mode (dev): acknowledge only

  const to = process.env.CONTACT_TO;
  if (!to)
    return NextResponse.json(
      { error: "Server misconfigured: CONTACT_TO is not set." },
      { status: 500 },
    );

  const d = parsed.data;
  const resend = new Resend(key);

  try {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM ?? "onboarding@resend.dev",
      to,
      replyTo: d.email,
      subject: `[Browser.supply] ${d.firstName} ${d.lastName} — ${d.template}`,
      text: emailText(d),
      html: emailHtml(d),
    });
    if (error)
      return NextResponse.json({ error: error.message }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 },
    );
  }
}
