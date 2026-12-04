import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
  consent?: boolean;
  channel?: string;
  website?: string;
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function notify(payload: Payload & { name: string }) {
  const lines = [
    `Name: ${payload.name}`,
    payload.phone ? `Phone: ${payload.phone}` : "",
    payload.email ? `Email: ${payload.email}` : "",
    payload.company ? `Website: ${payload.company}` : "",
    payload.service ? `Service: ${payload.service}` : "",
    payload.message ? `Message: ${payload.message}` : "",
    `Channel: ${payload.channel ?? "form"}`,
    `Received: ${new Date().toISOString()}`,
  ].filter(Boolean);

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error("[contact] webhook failed", error);
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (resendKey && to) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Digimark Website <onboarding@resend.dev>",
          to: [to],
          subject: `New enquiry — ${payload.name}`,
          text: lines.join("\n"),
        }),
      });
    } catch (error) {
      console.error("[contact] email failed", error);
    }
  }

  return lines;
}

export async function POST(request: Request) {
  let body: Payload;

  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions so they cannot probe the form.
  if (body.website) return NextResponse.json({ ok: true });

  const isChat = body.channel === "chat";

  const errors: Record<string, string> = {};
  if (!body.name || body.name.trim().length < 2) errors.name = "Name is required.";
  if (!isChat) {
    if (!body.email || !emailRe.test(body.email)) errors.email = "A valid email is required.";
  } else if (!body.email && !body.phone) {
    errors.phone = "A phone number or email is required.";
  }
  if (!body.service) errors.service = "Service is required.";
  if (!isChat && (!body.message || body.message.trim().length < 20)) {
    errors.message = "Message is too short.";
  }
  if (!body.consent) errors.consent = "Consent is required.";

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const lines = await notify({ ...body, name: body.name! });

  console.info("[contact] new enquiry\n" + lines.join("\n"));

  return NextResponse.json({ ok: true });
}
