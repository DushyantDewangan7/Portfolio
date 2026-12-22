import nodemailer, { type Transporter } from "nodemailer";
import { profile } from "@/lib/portfolio";

// Nodemailer needs Node's net/tls modules, so this route can't run on the Edge runtime.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let transporter: Transporter | null = null;

// Defaults to Gmail SMTP. SMTP_USER is the Gmail address and SMTP_PASS a 16-character
// Google App Password (not the account password). Any other SMTP provider works by
// setting SMTP_HOST / SMTP_PORT as well.
function getTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS?.replace(/\s/g, "");
  if (!user || !pass) return null;

  if (!transporter) {
    const port = Number(process.env.SMTP_PORT ?? 465);
    transporter = nodemailer.createTransport({
      auth: { pass, user },
      host: process.env.SMTP_HOST ?? "smtp.gmail.com",
      port,
      secure: port === 465,
    });
  }

  return transporter;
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

  // Newlines are stripped from the name because it goes into the subject header.
  const name = clean(payload.name, 100).replace(/[\r\n]+/g, " ");
  const email = clean(payload.email, 254);
  const message = clean(payload.message, 5000);

  if (!name || !EMAIL_PATTERN.test(email) || !message) {
    return Response.json(
      { message: "Please enter your name, a valid email, and a message." },
      { status: 400 },
    );
  }

  const mailer = getTransporter();
  if (!mailer) {
    console.error("Contact form: SMTP_USER and SMTP_PASS are not set.");
    return Response.json(
      { message: "Email delivery is not configured yet. Please use the email link below." },
      { status: 503 },
    );
  }

  const sender = process.env.SMTP_USER as string;
  const to = process.env.CONTACT_TO_EMAIL ?? profile.email;

  try {
    await mailer.sendMail({
      // Gmail only sends as the signed-in account, so the visitor goes in Reply-To:
      // pressing Reply in the inbox answers them directly.
      from: { address: sender, name: "Portfolio Contact" },
      html: `
        <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#111">
          <h2 style="margin:0 0 16px">New message from your portfolio</h2>
          <p style="margin:0"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:0 0 16px"><strong>Email:</strong>
            <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <div style="white-space:pre-wrap;border-left:3px solid #43e6bd;padding-left:12px">${escapeHtml(message)}</div>
        </div>`,
      replyTo: { address: email, name },
      subject: `Portfolio enquiry from ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, "", "Message:", message].join("\n"),
      to,
    });

    return Response.json({ message: "Thanks — your message has been sent." });
  } catch (error) {
    console.error("Contact email delivery failed", error);
    return Response.json(
      { message: "The message could not be delivered. Please try again or use the email link." },
      { status: 502 },
    );
  }
}
