import type { LocationStop } from "@/types";

export function TodayLocation({ locations }: { locations: LocationStop[] }) {
  const weekday = locations.find((l) => l.id === "kings-county-hospital");
  const saturday = locations.find((l) => l.id === "nostrand-herkimer");

  return (
    <section id="locations" className="stops">
      <div className="wrap">
        <div className="eyebrow">LOCATIONS &amp; HOURS</div>
        <h2>Find the truck</h2>
        <div className="stop-grid">
          {weekday ? (
            <article>
              <strong>Monday – Friday</strong>
              <h3>{weekday.name}</h3>
              <p>
                {weekday.address}, {weekday.city}, {weekday.state}
                <br />
                8 AM – 6 PM
              </p>
              <a href={weekday.directionsUrl}>Get directions</a>
            </article>
          ) : null}
          {saturday ? (
            <article>
              <strong>Saturdays</strong>
              <h3>Nostrand &amp; Herkimer</h3>
              <p>
                Nostrand Ave &amp; Herkimer St, {saturday.city}, {saturday.state}
                <br />
                8 AM – 6 PM
              </p>
              <a href={saturday.directionsUrl}>Get directions</a>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}
