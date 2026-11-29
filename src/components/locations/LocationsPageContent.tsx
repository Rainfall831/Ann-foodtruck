"use client";

import { MapPin, Navigation, CalendarDays } from "lucide-react";
import type { EventAppearance, LocationStop, OperatingConfig } from "@/types";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { OpenStatusBadge } from "@/components/layout/OpenStatus";
import { Badge } from "@/components/ui/Badge";
import {
  dayLabel,
  findLocation,
  formatHours,
  getDayOfWeekInTz,
  getScheduleForDay,
  orderedWeek,
} from "@/lib/schedule";
import { formatDateLong } from "@/lib/format";
import { useHasMounted, useNow } from "@/lib/use-now";
import { trackCtaClick } from "@/lib/analytics";

export function LocationsPageContent({
  config,
  locations,
  events,
}: {
  config: OperatingConfig;
  locations: LocationStop[];
  events: EventAppearance[];
}) {
  const mounted = useHasMounted();
  const now = useNow();
  const week = orderedWeek(config);

  let currentLocation: LocationStop | null = null;
  let currentHours: string | null = null;

  if (mounted) {
    const day = getDayOfWeekInTz(new Date(now), config.timezone);
    const entry = getScheduleForDay(config, day);
    currentLocation = findLocation(
      locations,
      entry?.locationId ?? config.defaultLocationId,
    );
    currentHours = entry?.isOpen ? formatHours(entry.hours) : null;
  }

  return (
    <>
      <Section
        eyebrow="Find the truck"
        title="Locations & schedule"
        description="Current stop, weekly rotation, and festival appearances. All addresses are placeholders."
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="border border-[var(--color-line)] bg-[var(--color-wash)] p-6 sm:p-8">
            <OpenStatusBadge config={config} />
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl tracking-tight">
              {currentLocation?.name ?? "Loading…"}
            </h3>
            {currentLocation && (
              <>
                <p className="mt-3 flex gap-2 text-[var(--color-muted)]">
                  <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                  {currentLocation.address}, {currentLocation.city},{" "}
                  {currentLocation.state} {currentLocation.zip}
                </p>
                {currentHours && (
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    Hours today: {currentHours}
                  </p>
                )}
                {currentLocation.notes && (
                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
                    {currentLocation.notes}
                  </p>
                )}
                <div className="mt-6">
                  <Button
                    href={currentLocation.directionsUrl}
                    external
                    variant="primary"
                    onClick={() =>
                      trackCtaClick("get_directions", "locations_page")
                    }
                  >
                    <Navigation className="size-4" aria-hidden />
                    Get Directions
                  </Button>
                </div>
              </>
            )}
          </div>

          <div
            className="flex min-h-64 items-center justify-center border border-dashed border-[var(--color-line)] bg-[var(--color-paper)] p-6 text-center"
            role="img"
            aria-label="Interactive map placeholder"
          >
            <div>
              <p className="font-[family-name:var(--font-display)] text-2xl">
                Map placeholder
              </p>
              <p className="mt-2 max-w-xs text-sm text-[var(--color-muted)]">
                Drop in Google Maps Embed or Mapbox when keys are available.
                Coordinates live on each location in{" "}
                <code className="text-xs">src/data/locations.ts</code>.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Weekly"
        title="Regular schedule"
        description={`Timezone: ${config.timezone}`}
        className="bg-[var(--color-wash)]"
      >
        <div className="overflow-x-auto border border-[var(--color-line)] bg-[var(--color-paper)]">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <caption className="sr-only">Weekly food truck schedule</caption>
            <thead className="bg-[var(--color-ink)] text-[var(--color-paper)]">
              <tr>
                <th className="px-4 py-3">Day</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Hours</th>
                <th className="px-4 py-3">Notes</th>
              </tr>
            </thead>
            <tbody>
              {week.map((entry) => {
                const loc = findLocation(locations, entry.locationId);
                return (
                  <tr
                    key={entry.id}
                    className="border-t border-[var(--color-line)]"
                  >
                    <td className="px-4 py-3 font-medium">
                      {dayLabel(entry.day)}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">
                      {entry.isOpen ? (loc?.name ?? "TBA") : "Closed"}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">
                      {entry.isOpen ? formatHours(entry.hours) : "—"}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">
                      {entry.label ?? "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        eyebrow="Special appearances"
        title="Festivals & events"
        description="Placeholder event calendar — swap with confirmed bookings."
      >
        <ul className="space-y-6">
          {events.map((event) => (
            <li
              key={event.id}
              className="grid gap-4 border border-[var(--color-line)] p-6 sm:grid-cols-[1fr_auto] sm:items-start"
            >
              <div>
                <div className="mb-2 flex flex-wrap gap-2">
                  <Badge tone="accent">Event</Badge>
                  <span className="inline-flex items-center gap-1 text-sm text-[var(--color-muted)]">
                    <CalendarDays className="size-3.5" aria-hidden />
                    {formatDateLong(event.date)}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
                  {event.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  {event.locationName} · {event.address}
                </p>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {formatHours(event.hours)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                  {event.description}
                </p>
              </div>
              <Button
                href={event.directionsUrl}
                external
                variant="secondary"
                className="sm:self-start"
              >
                Directions
              </Button>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
