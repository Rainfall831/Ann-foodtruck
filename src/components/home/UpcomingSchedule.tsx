"use client";

import type { LocationStop, OperatingConfig } from "@/types";
import { Section } from "@/components/ui/Section";
import {
  findLocation,
  formatHours,
  upcomingDaysFrom,
} from "@/lib/schedule";
import { useHasMounted, useNow } from "@/lib/use-now";
import { Button } from "@/components/ui/Button";

export function UpcomingSchedule({
  config,
  locations,
}: {
  config: OperatingConfig;
  locations: LocationStop[];
}) {
  const mounted = useHasMounted();
  const now = useNow();

  const rows = mounted
    ? upcomingDaysFrom(config, new Date(now), 5).map(
        ({ dateLabel, entry }) => {
          const loc = findLocation(locations, entry.locationId);
          return {
            dateLabel,
            place: loc?.name ?? "TBA",
            hours: formatHours(entry.hours),
          };
        },
      )
    : [];

  return (
    <Section
      eyebrow="This week"
      title="Upcoming stops"
      description="Sample weekly rotation — replace from the schedule data file or a future dashboard."
    >
      <div className="overflow-x-auto border border-[var(--color-line)]">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <caption className="sr-only">Upcoming food truck stops</caption>
          <thead className="bg-[var(--color-ink)] text-[var(--color-paper)]">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                When
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Where
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Hours
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-[var(--color-muted)]">
                  Loading schedule…
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={`${row.dateLabel}-${row.place}`}
                  className="border-t border-[var(--color-line)] transition-colors hover:bg-[var(--color-wash)]"
                >
                  <td className="px-4 py-3 font-medium text-[var(--color-ink)]">
                    {row.dateLabel}
                  </td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">
                    {row.place}
                  </td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">
                    {row.hours}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-8">
        <Button href="/locations" variant="secondary">
          Locations & schedule
        </Button>
      </div>
    </Section>
  );
}
