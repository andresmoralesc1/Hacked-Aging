import { NextResponse } from "next/server";

const BREVO_URL = "https://api.brevo.com/v3/smtp/email";

function isEmail(v: unknown): v is string {
  return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 254;
}

function isShort(v: unknown, max: number): v is string {
  return typeof v === "string" && v.trim().length > 0 && v.length <= max;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, message } = (body ?? {}) as Record<string, unknown>;

  if (!isShort(name, 100)) {
    return NextResponse.json({ ok: false, error: "Name required (max 100 chars)" }, { status: 400 });
  }
  if (!isEmail(email)) {
    return NextResponse.json({ ok: false, error: "Valid email required" }, { status: 400 });
  }
  if (!isShort(message, 5000)) {
    return NextResponse.json({ ok: false, error: "Message required (max 5000 chars)" }, { status: 400 });
  }

  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.CONTACT_SENDER_EMAIL ?? "noreply@hacked-aging.vercel.app";
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL ?? "privacy@hacked-aging.vercel.app";

  if (!apiKey) {
    // ponytail: no Brevo key in env → log only, do not leak to client
    console.error("contact: BREVO_API_KEY missing, message from", email);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch(BREVO_URL, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: "Hacked Aging Contact", email: senderEmail },
        to: [{ email: recipientEmail, name: "Hacked Aging" }],
        replyTo: { email, name },
        subject: `[Contact] ${name}`,
        htmlContent: `<p><strong>From:</strong> ${name} (${email})</p><p>${message.replace(/\n/g, "<br>")}</p>`,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("Brevo send failed", res.status, text);
      return NextResponse.json({ ok: false, error: "Email service error" }, { status: 502 });
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("contact route error", err);
    return NextResponse.json({ ok: false, error: "Internal error" }, { status: 500 });
  }
}