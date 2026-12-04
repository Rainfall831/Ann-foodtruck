import Link from "next/link";
import type { ContactInfo } from "@/types";
import { MailtoForm } from "@/components/forms/MailtoForm";
import { locations } from "@/data";

export function ContactPageContent({ contact }: { contact: ContactInfo }) {
  const office = locations.find((l) => l.id === "jamaica-linden") ?? locations[0];

  return (
    <main id="main-content" className="inside wrap">
      <h1>Let&apos;s talk!</h1>
      <p className="intro">{contact.responseNote}</p>
      <p>
        <a className="button" href={contact.phoneHref}>
          Call {contact.phone}
        </a>{" "}
        <a className="email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
      </p>
      <Link href="/locations">Truck locations and directions</Link>

      <div className="tables contact-details">
        <section>
          <h2>Business Hours</h2>
          <p>
            <strong>Truck · Mon – Sat</strong>
            <br />
            8:00 AM – 6:00 PM (New York time)
            <br />
            Closed Sundays
          </p>
          <p>
            <strong>Mailing office · Mon – Fri</strong>
            <br />
            9:00 AM – 6:00 PM
            <br />
            Sat – Sun Closed
          </p>
        </section>
        <section>
          <h2>Address</h2>
          {office ? (
            <p>
              {brandingLine()}
              <br />
              {office.address}, {office.city}, {office.state} {office.zip}
            </p>
          ) : null}
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            <a href={contact.phoneHref}>{contact.phone}</a>
          </p>
        </section>
      </div>

      <section className="panel">
        <h2>Contact Us</h2>
        <p>
          Preview your inquiry here. Call or email the truck to send your
          request.
        </p>
        <MailtoForm kind="contact" submitLabel="Send Message">
          <label>
            Name
            <input required autoComplete="name" name="Name" />
          </label>
          <label>
            Email
            <input required autoComplete="email" type="email" name="Email" />
          </label>
          <label>
            Phone
            <input autoComplete="tel" type="tel" name="Phone" />
          </label>
          <label className="full">
            Message
            <textarea required name="Message" rows={4} />
          </label>
        </MailtoForm>
      </section>
    </main>
  );
}

function brandingLine() {
  return "Caribbean Dreamz LLC";
}
