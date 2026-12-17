"use server";

import { createHash } from "node:crypto";

const recipient = "giannikakisgiwrgos@gmail.com";
const deliveryError = "Your message couldn’t be sent. Please try again.";
const emailPattern = /^[^\s@,<>;:"\\]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

type ContactResult = { ok: boolean; message: string };

export async function sendContactMessage(data: FormData): Promise<ContactResult> {
  const rawName = data.get("name");
  const rawEmail = data.get("email");
  const rawMessage = data.get("message");
  const name = typeof rawName === "string" ? rawName.trim() : "";
  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
  const message = typeof rawMessage === "string" ? rawMessage.trim() : "";

  if (
    data.get("website") ||
    !name || name.length > 100 ||
    !emailPattern.test(email) || email.length > 254 ||
    !message || message.length > 5000
  ) {
    return { ok: false, message: "Enter your name, a valid email address, and a message." };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    return { ok: false, message: "The contact form is temporarily unavailable." };
  }

  const body = JSON.stringify({
    from,
    to: [recipient],
    reply_to: email,
    subject: "New message from the wafflas.url contact form",
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
  // An unchanged submission can be retried after a network error without sending a second email.
  const submissionHash = createHash("sha256").update(body).digest("hex");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `wafflasurl-contact/${submissionHash}`,
      },
      body,
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error(`Resend rejected a contact message (HTTP ${response.status}).`);
      return { ok: false, message: deliveryError };
    }

    return { ok: true, message: "Message sent ✓" };
  } catch {
    return { ok: false, message: deliveryError };
  }
}
