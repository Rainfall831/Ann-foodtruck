"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { contact } from "@/data";
import { trackFormSubmit } from "@/lib/analytics";

export function MailtoForm({
  kind,
  children,
  submitLabel,
}: {
  kind: "catering" | "contact";
  children: ReactNode;
  submitLabel: string;
}) {
  const [result, setResult] = useState<{
    message: string;
    href: string;
    label: string;
  } | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const message = Array.from(new FormData(form), ([key, value]) =>
      `${key}: ${String(value)}`,
    ).join("\n");
    const catering = kind === "catering";
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(
      catering ? "Catering inquiry" : "Contact inquiry",
    )}&body=${encodeURIComponent(message)}`;

    setResult({
      message,
      href,
      label: catering ? "Open catering email draft" : "Email this inquiry",
    });
    trackFormSubmit(kind === "catering" ? "catering_inquiry" : "contact", true);
  }

  return (
    <>
      <form
        data-kind={kind}
        onSubmit={onSubmit}
        onInput={() => setResult(null)}
      >
        {children}
        <button className="button" type="submit">
          {submitLabel}
        </button>
      </form>
      <div role="status" className="result">
        {result ? (
          <>
            Your inquiry is ready to review. Send it from your email app.
            <pre>{result.message}</pre>
            <a href={result.href}>{result.label}</a>
          </>
        ) : null}
      </div>
    </>
  );
}
