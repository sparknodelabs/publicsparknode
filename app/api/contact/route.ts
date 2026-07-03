import { NextResponse } from "next/server";
import { Resend } from "resend";
import company from "@/data/company.json";

export async function POST(request: Request) {
  const { name, phone, email, product, message } = await request.json();

  if (!name || !phone || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || company.contact.email;

  if (!apiKey) {
    console.log("New contact enquiry (RESEND_API_KEY not set, logging only):", {
      name,
      phone,
      email,
      product,
      message,
    });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL || "DHPL Website <onboarding@resend.dev>",
    to: toEmail,
    replyTo: email,
    subject: `New enquiry from ${name}${product ? ` — ${product}` : ""}`,
    text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nProduct: ${product || "N/A"}\n\nMessage:\n${message}`,
  });

  if (error) {
    return NextResponse.json({ error: "Failed to send email" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}
