import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Optional Resend integration if RESEND_API_KEY is configured in Vercel
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: ["ankit1710pal@gmail.com"],
          reply_to: email,
          subject: `Portfolio message from ${name}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json({
          ok: true,
          deliveredVia: "fallback",
          message:
            "Message validated! Connect RESEND_API_KEY on Vercel for automatic inbox delivery, or open your email client below.",
        });
      }

      return NextResponse.json({
        ok: true,
        deliveredVia: "resend",
        message: "Sent straight to Ankit's inbox. Expect a reply soon!",
      });
    }

    return NextResponse.json({
      ok: true,
      deliveredVia: "mailto",
      message:
        "Note prepared! Click 'Open in Mail App' to send directly to ankit1710pal@gmail.com, or copy Ankit's email.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
