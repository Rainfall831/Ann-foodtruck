"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { trackFormSubmit } from "@/lib/analytics";
import { cn } from "@/lib/format";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = { name: "", email: "", message: "" };

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email.";
  if (!values.message.trim() || values.message.trim().length < 10)
    errors.message = "Message must be at least 10 characters.";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length) {
      trackFormSubmit("contact", false);
      return;
    }
    setSubmitting(true);
    // MOCK SUBMIT ONLY — no network request.
    await new Promise((r) => setTimeout(r, 500));
    setSubmitting(false);
    setSuccess(true);
    setValues(initial);
    trackFormSubmit("contact", true);
  }

  if (success) {
    return (
      <div
        className="border border-emerald-800 bg-emerald-50 p-6"
        role="status"
        aria-live="polite"
      >
        <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
          Message sent (mock)
        </h3>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          This was a simulated submission. No email was delivered. Wire to
          Supabase, Resend, or Netlify Forms when ready.
        </p>
        <div className="mt-4">
          <Button type="button" variant="secondary" onClick={() => setSuccess(false)}>
            Send another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Contact form">
      <p className="text-xs text-[var(--color-muted)]">
        Mock contact form — client-side validation only.
      </p>
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold">
          Name
        </label>
        <input
          id="contact-name"
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          className={field(errors.name)}
          autoComplete="name"
          required
        />
        {errors.name && (
          <p className="mt-1.5 text-sm text-red-700" role="alert">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          className={field(errors.email)}
          autoComplete="email"
          required
        />
        {errors.email && (
          <p className="mt-1.5 text-sm text-red-700" role="alert">
            {errors.email}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          className={field(errors.message)}
          required
        />
        {errors.message && (
          <p className="mt-1.5 text-sm text-red-700" role="alert">
            {errors.message}
          </p>
        )}
      </div>
      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function field(error?: string) {
  return cn(
    "w-full border bg-[var(--color-paper)] px-3 py-2.5 text-sm outline-none transition",
    "focus-visible:border-[var(--color-ink)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30",
    error ? "border-red-600" : "border-[var(--color-line)]",
  );
}
