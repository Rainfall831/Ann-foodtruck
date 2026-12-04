import type { LocationStop } from "@/types";
import { TodayLine } from "@/components/locations/TodayLine";

export function LocationsPageContent({
  locations,
}: {
  locations: LocationStop[];
}) {
  const weekday = locations.find((l) => l.id === "kings-county-hospital");
  const saturday = locations.find((l) => l.id === "nostrand-herkimer");
  const office = locations.find((l) => l.id === "jamaica-linden");

  return (
    <main id="main-content" className="inside wrap">
      <h1>Find the truck</h1>
      <p className="intro">
        Monday through Saturday, 8:00 AM–6:00 PM, New York time. Closed Sundays.
      </p>
      <TodayLine />
      <div className="stop-grid">
        {weekday ? (
          <article id={weekday.id}>
            <strong>Monday – Friday · {weekday.neighborhood}</strong>
            <h3>{weekday.name}</h3>
            <p>
              {weekday.address}, {weekday.city}, {weekday.state} {weekday.zip}
              <br />
              8:00 AM–6:00 PM
            </p>
            <a href={weekday.directionsUrl}>Get directions</a>
          </article>
        ) : null}
        {saturday ? (
          <article id={saturday.id}>
            <strong>Saturday · {saturday.neighborhood}</strong>
            <h3>{saturday.name}</h3>
            <p>
              {saturday.city}, {saturday.state} {saturday.zip}
              <br />
              8:00 AM–6:00 PM
            </p>
            <a href={saturday.directionsUrl}>Get directions</a>
          </article>
        ) : null}
      </div>
      {weekday?.mapEmbedUrl ? (
        <iframe
          title={`Map of ${weekday.name}`}
          src={weekday.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : null}
      {office ? (
        <section
          className="panel"
          data-lat={office.geo.lat}
          data-lng={office.geo.lng}
        >
          <h2>Mailing office</h2>
          <p>
            Caribbean Dreamz LLC
            <br />
            {office.address}, {office.city}, {office.state} {office.zip}
            <br />
            Mon – Fri 9:00 AM–6:00 PM · Sat – Sun Closed
          </p>
          <a href={office.directionsUrl}>Get directions</a>
        </section>
      ) : null}
    </main>
  );
}
