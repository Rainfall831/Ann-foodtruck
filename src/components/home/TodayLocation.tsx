"use client";

import { MapPin, Clock, Navigation } from "lucide-react";
import type { LocationStop, OperatingConfig } from "@/types";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { OpenStatusBadge } from "@/components/layout/OpenStatus";
import {
  findLocation,
  formatHours,
  getDayOfWeekInTz,
  getScheduleForDay,
} from "@/lib/schedule";
import { useHasMounted, useNow } from "@/lib/use-now";
import { trackCtaClick } from "@/lib/analytics";

export function TodayLocation({
  config,
  locations,
}: {
  config: OperatingConfig;
  locations: LocationStop[];
}) {
  const mounted = useHasMounted();
  const now = useNow();

  let location: LocationStop | null = null;
  let hours: string | null = null;
  let label: string | undefined;

  if (mounted) {
    const day = getDayOfWeekInTz(new Date(now), config.timezone);
    const entry = getScheduleForDay(config, day);
    location = findLocation(
      locations,
      entry?.locationId ?? config.defaultLocationId,
    );
    hours = entry?.isOpen ? formatHours(entry.hours) : null;
    label = entry?.label;
  }

  return (
    <Section
      className="bg-[var(--color-wash)]"
      eyebrow="Today"
      title="Where we’re parked"
      description="Live open/closed status uses the configured weekly schedule in America/New_York."
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <OpenStatusBadge config={config} className="mb-4" />
          {location ? (
            <>
              <h3 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--color-ink)] sm:text-4xl">
                {location.name}
              </h3>
              <p className="mt-2 flex items-start gap-2 text-[var(--color-muted)]">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>
                  {location.address}, {location.city}, {location.state}{" "}
                  {location.zip}
                  {location.neighborhood ? ` · ${location.neighborhood}` : ""}
                </span>
              </p>
              {hours && (
                <p className="mt-2 flex items-center gap-2 text-[var(--color-muted)]">
                  <Clock className="size-4 shrink-0" aria-hidden />
                  {hours}
                  {label ? ` · ${label}` : ""}
                </p>
              )}
              {location.notes && (
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted)]">
                  {location.notes}
                </p>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={location.directionsUrl}
                  external
                  variant="primary"
                  onClick={() => trackCtaClick("get_directions", "home_today")}
                >
                  <Navigation className="size-4" aria-hidden />
                  Get Directions
                </Button>
                <Button href="/locations" variant="secondary">
                  Weekly schedule
                </Button>
              </div>
            </>
          ) : (
            <p className="text-[var(--color-muted)]">Loading today’s stop…</p>
          )}
        </div>

        <div
          className="flex min-h-56 items-center justify-center border border-dashed border-[var(--color-line)] bg-[var(--color-paper)] p-6 text-center"
          role="img"
          aria-label="Map placeholder"
        >
          <div>
            <p className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)]">
              Map placeholder
            </p>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Embed Google Maps or Mapbox here when API keys are ready.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
