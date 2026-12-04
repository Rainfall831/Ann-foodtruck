import Link from "next/link";
import { contact } from "@/data";

export function CateringPromo() {
  return (
    <section className="contact wrap" id="catering">
      <div>
        <div className="eyebrow">CATERING</div>
        <h2>We Cater for All Occasions</h2>
        <p>
          <Link href="/catering">Explore catering trays</Link> for your next
          event. Call or email to talk about the menu, date, and number of
          guests.
        </p>
        <a className="button" href={contact.phoneHref}>
          Call {contact.phone}
        </a>
        <a className="email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
      </div>
    </section>
  );
}
