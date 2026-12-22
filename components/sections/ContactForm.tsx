"use client";

import type { FormEvent } from "react";
import { useState } from "react";

// The contact form, posting to /api/contact (Nodemailer). Used on the home page's
// contact scene and on the /contact page.
export function ContactForm({ className = "" }: { className?: string }) {
  const [submissionState, setSubmissionState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [submissionMessage, setSubmissionMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmissionState("sending");
    setSubmissionMessage("");

    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify({
          company: formData.get("company"),
          email: formData.get("email"),
          message: formData.get("message"),
          name: formData.get("name"),
        }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "The message could not be sent.");
      }

      form.reset();
      setSubmissionState("success");
      setSubmissionMessage(result.message || "Thanks — your message has been sent.");
    } catch (error) {
      setSubmissionState("error");
      setSubmissionMessage(
        error instanceof Error ? error.message : "The message could not be sent.",
      );
    }
  }

  return (
    <form
      className={`contact-form grid w-full gap-3 rounded-2xl border border-white/[0.08] p-8 text-left ${className}`}
      style={{
        background: "rgba(10, 12, 20, 0.92)",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
      }}
      onSubmit={handleSubmit}
    >
      <label className="sr-only" aria-hidden>
        Company
        <input autoComplete="off" name="company" tabIndex={-1} />
      </label>
      <label className="relative">
        <input
          autoComplete="name"
          className="contact-field peer h-14 w-full rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 pt-5 text-[15px] text-white outline-none transition focus:border-[var(--accent)]"
          maxLength={100}
          name="name"
          placeholder=" "
          required
        />
        <span className="pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] transition peer-focus:top-1.5 peer-focus:text-xs peer-valid:top-1.5 peer-valid:text-xs">
          Name
        </span>
      </label>
      <label className="relative">
        <input
          autoComplete="email"
          className="contact-field peer h-14 w-full rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 pt-5 text-[15px] text-white outline-none transition focus:border-[var(--accent)]"
          maxLength={254}
          name="email"
          placeholder=" "
          required
          type="email"
        />
        <span className="pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] transition peer-focus:top-1.5 peer-focus:text-xs peer-valid:top-1.5 peer-valid:text-xs">
          Email
        </span>
      </label>
      <label className="relative">
        <textarea
          className="contact-textarea peer min-h-28 w-full rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 pt-6 text-[15px] text-white outline-none transition focus:border-[var(--accent)]"
          maxLength={5000}
          name="message"
          placeholder=" "
          required
        />
        <span className="pointer-events-none absolute left-4 top-4 text-sm text-[var(--muted)] transition peer-focus:top-1.5 peer-focus:text-xs peer-valid:top-1.5 peer-valid:text-xs">
          Project
        </span>
      </label>
      <button
        className="contact-submit mt-1 rounded-lg border border-[var(--accent)] bg-[var(--accent)] px-5 py-3 font-semibold text-[#04100c] shadow-[0_0_38px_rgba(67,230,189,.24)] transition hover:bg-white disabled:cursor-wait disabled:opacity-60"
        data-cursor="focus"
        disabled={submissionState === "sending"}
        type="submit"
      >
        {submissionState === "sending" ? "Sending…" : "Send signal"}
      </button>
      {submissionMessage ? (
        <p
          aria-live="polite"
          className={`contact-status text-sm ${
            submissionState === "success" ? "text-[var(--accent)]" : "text-[#ff9a7d]"
          }`}
          role="status"
        >
          {submissionMessage}
        </p>
      ) : null}
    </form>
  );
}
