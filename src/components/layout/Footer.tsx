import Link from "next/link";
import type { Branding, ContactInfo, NavItem } from "@/types";
import { Container } from "@/components/ui/Container";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
} from "@/components/ui/SocialIcons";

export function Footer({
  branding,
  navigation,
  contact,
}: {
  branding: Branding;
  navigation: NavItem[];
  contact: ContactInfo;
}) {
  return (
    <footer className="mt-auto border-t border-[var(--color-line)] bg-[var(--color-ink)] text-[var(--color-paper)]">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-[family-name:var(--font-display)] text-4xl tracking-tight">
            {branding.logoText}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-300">
            {branding.tagline}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-400">
            {branding.description}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
            Explore
          </p>
          <ul className="mt-4 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-stone-200 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-stone-200">
            <li>
              <a href={contact.phoneHref} className="transition hover:text-white">
                {contact.phone}
              </a>
            </li>
            <li>
              {contact.email.toLowerCase().includes("tbd") ? (
                <span className="text-stone-400">{contact.email}</span>
              ) : (
                <a
                  href={`mailto:${contact.email}`}
                  className="transition hover:text-white"
                >
                  {contact.email}
                </a>
              )}
            </li>
          </ul>
          {contact.social.instagram.startsWith("#") ? (
            <p className="mt-5 text-xs text-stone-500">Social profiles TBD</p>
          ) : (
            <div className="mt-5 flex gap-3">
              <SocialLink href={contact.social.instagram} label="Instagram">
                <InstagramIcon className="size-5" />
              </SocialLink>
              <SocialLink href={contact.social.facebook} label="Facebook">
                <FacebookIcon className="size-5" />
              </SocialLink>
              <SocialLink href={contact.social.twitter} label="X / Twitter">
                <XIcon className="size-5" />
              </SocialLink>
            </div>
          )}
        </div>
      </Container>

      <div className="border-t border-stone-700">
        <Container className="flex flex-col gap-2 py-5 text-xs text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {branding.legalName}. Call {contact.phone}.
          </p>
          <p>Built for conversion · Mobile-first · No live payments</p>
        </Container>
      </div>
    </footer>
  );
}

function SocialLink({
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
      className="inline-flex size-10 items-center justify-center border border-stone-600 text-stone-200 transition hover:border-white hover:text-white"
    >
      {children}
    </a>
  );
}
