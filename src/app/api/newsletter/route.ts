import { NextResponse } from "next/server";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const { email } = (await request.json()) as { email?: string };
    if (!email || !emailRe.test(email)) {
      return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 422 });
    }

    // TODO: connect your ESP (Mailchimp, ConvertKit, Resend, HubSpot).
    console.info("[newsletter] subscribe", { email, at: new Date().toISOString() });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
