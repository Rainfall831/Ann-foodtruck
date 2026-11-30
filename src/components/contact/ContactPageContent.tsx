import { Phone, Mail, Clock } from "lucide-react";
import type { ContactInfo, OperatingConfig } from "@/types";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
} from "@/components/ui/SocialIcons";
import { dayLabel, formatHours, orderedWeek } from "@/lib/schedule";

export function ContactPageContent({
  contact,
  config,
}: {
  contact: ContactInfo;
  config: OperatingConfig;
}) {
  const week = orderedWeek(config);

  return (
    <Section
      eyebrow="Contact"
      title="Say hello"
      description="Call for orders and questions. Catering inquiries can also use the Catering form."
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <ContactForm />

        <div className="space-y-8">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
              Direct lines
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-2 text-[var(--color-ink)] transition hover:text-[var(--color-accent)]"
                >
                  <Phone className="size-4" aria-hidden />
                  {contact.phone}
                </a>
              </li>
              <li>
                {contact.email.toLowerCase().includes("tbd") ? (
                  <span className="inline-flex items-center gap-2 text-[var(--color-muted)]">
                    <Mail className="size-4" aria-hidden />
                    {contact.email}
                  </span>
                ) : (
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 text-[var(--color-ink)] transition hover:text-[var(--color-accent)]"
                  >
                    <Mail className="size-4" aria-hidden />
                    {contact.email}
                  </a>
                )}
              </li>
            </ul>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {contact.responseNote}
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
              Social
            </h2>
            {contact.social.instagram.startsWith("#") ? (
              <p className="mt-4 text-sm text-[var(--color-muted)]">
                Social profiles TBD — not provided yet.
              </p>
            ) : (
              <div className="mt-4 flex gap-3">
                <Social href={contact.social.instagram} label="Instagram">
                  <InstagramIcon className="size-5" />
                </Social>
                <Social href={contact.social.facebook} label="Facebook">
                  <FacebookIcon className="size-5" />
                </Social>
                <Social href={contact.social.twitter} label="X / Twitter">
                  <XIcon className="size-5" />
                </Social>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
              Operating rhythm
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-[var(--color-muted)]">
              <Clock className="size-4" aria-hidden />
              Schedule timezone: {config.timezone}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
              {week.map((entry) => (
                <li key={entry.id} className="flex justify-between gap-4 border-b border-[var(--color-line)] py-2">
                  <span className="font-medium text-[var(--color-ink)]">
                    {dayLabel(entry.day)}
                  </span>
                  <span>
                    {entry.isOpen ? formatHours(entry.hours) : "Closed"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex size-11 items-center justify-center border border-[var(--color-line)] text-[var(--color-ink)] transition hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
    >
      {children}
    </a>
  );
}
