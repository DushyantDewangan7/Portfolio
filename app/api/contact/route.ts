import { profile } from "@/lib/portfolio";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  company?: unknown;
  email?: unknown;
  message?: unknown;
  name?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ message: "Invalid form submission." }, { status: 400 });
  }

  // Honeypot field: report success without sending anything when a bot fills it.
  if (clean(payload.company, 100)) {
    return Response.json({ message: "Message sent successfully." });
  }

  const name = clean(payload.name, 100);
  const email = clean(payload.email, 254);
  const message = clean(payload.message, 5000);

  if (!name || !EMAIL_PATTERN.test(email) || !message) {
    return Response.json(
      { message: "Please enter your name, a valid email, and a message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { message: "Email delivery is not configured yet. Please use the email link below." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        text: [`Name: ${name}`, `Email: ${email}`, "", "Message:", message].join("\n"),
        to: [process.env.CONTACT_TO_EMAIL ?? profile.email],
      }),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": crypto.randomUUID(),
      },
      method: "POST",
    });

    if (response.ok) {
      return Response.json({ message: "Thanks — your message has been sent." });
    }

    console.error("Contact email delivery failed", response.status, await response.text());
  } catch (error) {
    console.error("Contact email delivery failed", error);
  }

  return Response.json(
    { message: "The message could not be delivered. Please try again or use the email link." },
    { status: 502 },
  );
}
