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

type Delivery = { channel: "webhook" | "email"; ok: boolean; detail: string };

async function postWebhook(webhook: string, payload: Payload): Promise<Delivery> {
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return { channel: "webhook", ok: false, detail: `HTTP ${res.status} ${body.slice(0, 180)}` };
    }
    return { channel: "webhook", ok: true, detail: `HTTP ${res.status}` };
  } catch (error) {
    return { channel: "webhook", ok: false, detail: String(error) };
  }
}

async function postEmail(
  apiKey: string,
  to: string,
  payload: Payload,
  lines: string[],
): Promise<Delivery> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Digimark Website <onboarding@resend.dev>",
        to: [to],
        reply_to: payload.email ? [payload.email] : undefined,
        subject: `New enquiry - ${payload.name}`,
        text: lines.join("\n"),
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      return { channel: "email", ok: false, detail: `HTTP ${res.status} ${body.slice(0, 180)}` };
    }
    return { channel: "email", ok: true, detail: `HTTP ${res.status}` };
  } catch (error) {
    return { channel: "email", ok: false, detail: String(error) };
  }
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

  const lines = [
    `Name: ${body.name}`,
    body.phone ? `Phone: ${body.phone}` : "",
    body.email ? `Email: ${body.email}` : "",
    body.company ? `Website: ${body.company}` : "",
    body.service ? `Service: ${body.service}` : "",
    body.budget ? `Budget: ${body.budget}` : "",
    body.message ? `Message: ${body.message}` : "",
    `Channel: ${body.channel ?? "form"}`,
    `Received: ${new Date().toISOString()}`,
  ].filter(Boolean);

  // Always record the enquiry server-side first, so nothing is lost when a
  // provider is down or misconfigured.
  console.info("[contact] new enquiry\n" + lines.join("\n"));

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const emailReady = Boolean(resendKey && to);

  if (!webhook && !emailReady) {
    console.error(
      "[contact] delivery is not configured. Set CONTACT_WEBHOOK_URL or both RESEND_API_KEY and CONTACT_TO_EMAIL. The enquiry above was logged only.",
    );
    return NextResponse.json(
      {
        ok: false,
        error: "delivery_unconfigured",
        message:
          "The form is not connected to an inbox yet, so this enquiry was not delivered. Email info@digimarktechnologies.com or call the number on the contact page.",
      },
      { status: 503 },
    );
  }

  const attempts: Promise<Delivery>[] = [];
  if (webhook) attempts.push(postWebhook(webhook, body));
  if (emailReady) attempts.push(postEmail(resendKey!, to!, body, lines));

  const results = await Promise.all(attempts);
  const delivered = results.filter((r) => r.ok);

  for (const r of results) {
    if (!r.ok) console.error(`[contact] ${r.channel} delivery failed: ${r.detail}`);
  }

  if (!delivered.length) {
    return NextResponse.json(
      {
        ok: false,
        error: "delivery_failed",
        message:
          "The enquiry reached the server but could not be delivered. Email info@digimarktechnologies.com or call the number on the contact page.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
