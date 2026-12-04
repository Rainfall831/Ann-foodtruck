import type { CateringEventType, CateringTrayItem } from "@/types";
import { MailtoForm } from "@/components/forms/MailtoForm";
import {
  cateringTrayCategoryLabels,
  cateringTrayCategoryOrder,
  contact,
} from "@/data";
import { formatPrice } from "@/lib/format";

function formatPrepOptions(options: string[]): string {
  const opts = options.map((o) => o.toLowerCase());
  if (opts.length === 1) return opts[0];
  if (opts.length === 2) return `${opts[0]} or ${opts[1]}`;
  return `${opts.slice(0, -1).join(", ")}, or ${opts.at(-1)}`;
}

function trayLabel(item: CateringTrayItem): string {
  if (!item.prepOptions?.length) return item.name;
  const opts = formatPrepOptions(item.prepOptions);
  if (item.name.toLowerCase().includes("wing")) return `Wings (${opts})`;
  if (item.name.toLowerCase().includes("romaine")) return `Romaine (${opts})`;
  if (item.name.toLowerCase().includes("whiting")) return `Whiting (${opts})`;
  return `${item.name} (${opts})`;
}

export function CateringPageContent({
  trays,
  sides,
  eventTypes,
}: {
  trays: CateringTrayItem[];
  sides: CateringTrayItem[];
  eventTypes: CateringEventType[];
}) {
  return (
    <main id="main-content" className="inside wrap">
      <h1>We Cater for All Occasions</h1>
      <p className="intro">
        Build your spread with half and full trays. Call to order or prepare a
        catering inquiry.
      </p>
      <a className="button" href={contact.phoneHref}>
        Call {contact.phone}
      </a>
      <div className="tables">
        {cateringTrayCategoryOrder.map((categoryId) => {
          const items =
            categoryId === "sides"
              ? sides
              : trays.filter((t) => t.category === categoryId);
          if (!items.length) return null;

          return (
            <div className="table-scroll" key={categoryId}>
              <table>
                <caption>{cateringTrayCategoryLabels[categoryId]}</caption>
                <thead>
                  <tr>
                    <th>Tray</th>
                    <th>Half tray</th>
                    <th>Full tray</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <th scope="row">{trayLabel(item)}</th>
                      <td>{formatPrice(item.halfTray)}</td>
                      <td>{formatPrice(item.fullTray)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
      <section className="panel">
        <h2>Catering inquiry</h2>
        <p>Prepare an email draft, then send it from your email app.</p>
        <MailtoForm kind="catering" submitLabel="Prepare email draft">
          <label>
            Your name
            <input required autoComplete="name" name="Name" />
          </label>
          <label>
            Email
            <input required autoComplete="email" type="email" name="Email" />
          </label>
          <label>
            Event type
            <select name="Event type" required defaultValue="">
              <option value="">Select an event</option>
              {eventTypes.map((type) => (
                <option key={type.id} value={type.label}>
                  {type.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Event date
            <input required type="date" name="Date" />
          </label>
          <label>
            Guest count
            <input required type="number" min={1} name="Guests" />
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
