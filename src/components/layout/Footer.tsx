import Link from "next/link";
import type { Branding, ContactInfo, NavItem } from "@/types";
import { locations } from "@/data";

export function Footer({
  branding,
  contact,
  navigation,
}: {
  branding: Branding;
  contact?: ContactInfo;
  navigation: NavItem[];
}) {
  const office = locations.find((l) => l.id === "jamaica-linden") ?? locations[0];
  const address = office
    ? `${office.address}, ${office.city}, ${office.state} ${office.zip}`
    : "";
  const mapsUrl =
    office?.directionsUrl ??
    (address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
      : undefined);

  return (
    <footer className="site-footer">
      <div className="site-footer-inner wrap">
        <div className="site-footer-brand">
          <Link
            className="site-footer-brand-link"
            href="/"
            aria-label={`${branding.name} home`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="site-footer-logo"
              src={branding.logoSrc ?? "/images/logo.webp"}
              width={48}
              height={48}
              alt=""
            />
            <span className="site-footer-brand-text">
              <strong>{branding.legalName}</strong>
              <span>{branding.tagline}</span>
            </span>
          </Link>
        </div>

        <nav className="site-footer-nav" aria-label="Footer">
          <h2 className="site-footer-heading">Quick Links</h2>
          <div className="site-footer-links">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className="site-footer-contact">
          <h2 className="site-footer-heading">Contact</h2>
          <div className="site-footer-contact-list">
            {contact ? (
              <>
                <a href={contact.phoneHref}>{contact.phone}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </>
            ) : null}
            {address && mapsUrl ? (
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                {address}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
