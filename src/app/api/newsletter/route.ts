import { NextResponse } from "next/server";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    let email: string | undefined;
    let fromForm = false;

    if (contentType.includes("application/json")) {
      ({ email } = (await request.json()) as { email?: string });
    } else {
      const form = await request.formData();
      email = String(form.get("email") ?? "");
      fromForm = true;
    }

    if (!email || !emailRe.test(email)) {
      if (fromForm) {
        return NextResponse.redirect(new URL("/?newsletter=invalid", request.url), 303);
      }
      return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 422 });
    }

    // TODO: connect your ESP (Mailchimp, ConvertKit, Resend, HubSpot).
    console.info("[newsletter] subscribe", { email, at: new Date().toISOString() });

    if (fromForm) {
      return NextResponse.redirect(new URL("/?newsletter=subscribed", request.url), 303);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
