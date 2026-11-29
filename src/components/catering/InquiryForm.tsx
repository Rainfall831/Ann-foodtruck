"use client";

import { useState, type FormEvent } from "react";
import type { CateringEventType } from "@/types";
import { Button } from "@/components/ui/Button";
import { getRepositories } from "@/repositories";
import { trackFormSubmit } from "@/lib/analytics";
import { cn } from "@/lib/format";

type FormState = {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  location: string;
  guestCount: string;
  eventType: string;
  details: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  eventDate: "",
  location: "",
  guestCount: "",
  eventType: "",
  details: "",
};

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter a valid email.";
  if (!values.phone.trim()) errors.phone = "Phone is required.";
  else if (values.phone.replace(/\D/g, "").length < 10)
    errors.phone = "Enter a valid phone number.";
  if (!values.eventDate) errors.eventDate = "Event date is required.";
  if (!values.location.trim()) errors.location = "Event location is required.";
  const guests = Number(values.guestCount);
  if (!values.guestCount || Number.isNaN(guests) || guests < 1)
    errors.guestCount = "Enter guest count (1+).";
  if (!values.eventType) errors.eventType = "Select an event type.";
  if (!values.details.trim() || values.details.trim().length < 10)
    errors.details = "Add a few details (at least 10 characters).";
  return errors;
}

export function InquiryForm({ eventTypes }: { eventTypes: CateringEventType[] }) {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      trackFormSubmit("catering_inquiry", false);
      return;
    }

    setSubmitting(true);
    try {
      // MOCK ONLY — localRepositories.catering.submitInquiry does not hit a network endpoint.
      const result = await getRepositories().catering.submitInquiry({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        eventDate: values.eventDate,
        location: values.location.trim(),
        guestCount: Number(values.guestCount),
        eventType: values.eventType,
        details: values.details.trim(),
      });
      setSuccessId(result.id);
      setValues(initial);
      trackFormSubmit("catering_inquiry", true);
    } finally {
      setSubmitting(false);
    }
  }

  if (successId) {
    return (
      <div
        className="border border-emerald-800 bg-emerald-50 p-6 text-[var(--color-ink)]"
        role="status"
        aria-live="polite"
      >
        <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
          Inquiry received (mock)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
          Thanks — this was a simulated submission only. No email was sent and
          nothing was stored on a server. Reference:{" "}
          <code className="text-xs">{successId}</code>
        </p>
        <div className="mt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setSuccessId(null)}
          >
            Send another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Catering inquiry">
      <p className="text-xs text-[var(--color-muted)]">
        Mock form — validates client-side and shows success feedback. Does not POST
        to a real endpoint.
      </p>

      <Field label="Name" htmlFor="catering-name" error={errors.name}>
        <input
          id="catering-name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          className={inputClass(errors.name)}
          required
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" htmlFor="catering-email" error={errors.email}>
          <input
            id="catering-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass(errors.email)}
            required
          />
        </Field>
        <Field label="Phone" htmlFor="catering-phone" error={errors.phone}>
          <input
            id="catering-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass(errors.phone)}
            required
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Event date"
          htmlFor="catering-date"
          error={errors.eventDate}
        >
          <input
            id="catering-date"
            name="eventDate"
            type="date"
            value={values.eventDate}
            onChange={(e) => update("eventDate", e.target.value)}
            className={inputClass(errors.eventDate)}
            required
          />
        </Field>
        <Field
          label="Guest count"
          htmlFor="catering-guests"
          error={errors.guestCount}
        >
          <input
            id="catering-guests"
            name="guestCount"
            type="number"
            min={1}
            inputMode="numeric"
            value={values.guestCount}
            onChange={(e) => update("guestCount", e.target.value)}
            className={inputClass(errors.guestCount)}
            required
          />
        </Field>
      </div>

      <Field
        label="Event location"
        htmlFor="catering-location"
        error={errors.location}
      >
        <input
          id="catering-location"
          name="location"
          value={values.location}
          onChange={(e) => update("location", e.target.value)}
          className={inputClass(errors.location)}
          placeholder="Venue or address"
          required
        />
      </Field>

      <Field label="Event type" htmlFor="catering-type" error={errors.eventType}>
        <select
          id="catering-type"
          name="eventType"
          value={values.eventType}
          onChange={(e) => update("eventType", e.target.value)}
          className={inputClass(errors.eventType)}
          required
        >
          <option value="">Select type</option>
          {eventTypes.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Details" htmlFor="catering-details" error={errors.details}>
        <textarea
          id="catering-details"
          name="details"
          rows={5}
          value={values.details}
          onChange={(e) => update("details", e.target.value)}
          className={inputClass(errors.details)}
          placeholder="Menu preferences, timing, dietary needs…"
          required
        />
      </Field>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? "Sending…" : "Submit inquiry"}
      </Button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(error?: string) {
  return cn(
    "w-full border bg-[var(--color-paper)] px-3 py-2.5 text-sm text-[var(--color-ink)] outline-none transition",
    "focus-visible:border-[var(--color-ink)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30",
    error ? "border-red-600" : "border-[var(--color-line)]",
  );
}
