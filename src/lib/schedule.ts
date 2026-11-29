import type {
  DayOfWeek,
  LocationStop,
  OperatingConfig,
  ScheduleEntry,
  TimeRange,
} from "@/types";

const DAY_ORDER: DayOfWeek[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

export type OpenStatus = {
  isOpen: boolean;
  label: "Open now" | "Closed";
  detail: string;
  todayEntry: ScheduleEntry | null;
};

function parseHm(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

function formatHm(hm: string): string {
  const [hRaw, m] = hm.split(":").map(Number);
  const suffix = hRaw >= 12 ? "PM" : "AM";
  const h = ((hRaw + 11) % 12) + 1;
  return `${h}:${m.toString().padStart(2, "0")} ${suffix}`;
}

export function formatHours(hours: TimeRange): string {
  return `${formatHm(hours.open)} – ${formatHm(hours.close)}`;
}

export function getDayOfWeekInTz(date: Date, timeZone: string): DayOfWeek {
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
  })
    .format(date)
    .toLowerCase() as DayOfWeek;
  return day;
}

export function getMinutesInTz(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  return hour * 60 + minute;
}

export function getScheduleForDay(
  config: OperatingConfig,
  day: DayOfWeek,
): ScheduleEntry | null {
  return config.weeklySchedule.find((e) => e.day === day) ?? null;
}

export function isWithinHours(nowMinutes: number, hours: TimeRange): boolean {
  const open = parseHm(hours.open);
  const close = parseHm(hours.close);
  if (close < open) {
    // Overnight window
    return nowMinutes >= open || nowMinutes < close;
  }
  return nowMinutes >= open && nowMinutes < close;
}

export function resolveOpenStatus(
  config: OperatingConfig,
  now: Date = new Date(),
): OpenStatus {
  const forced = config.announcementOverride?.forceStatus;
  const today = getDayOfWeekInTz(now, config.timezone);
  const todayEntry = getScheduleForDay(config, today);

  if (forced === "open") {
    return {
      isOpen: true,
      label: "Open now",
      detail:
        config.announcementOverride?.message ??
        "Open — see today's location for hours.",
      todayEntry,
    };
  }
  if (forced === "closed") {
    return {
      isOpen: false,
      label: "Closed",
      detail:
        config.announcementOverride?.message ??
        "Temporarily closed — check the schedule for the next stop.",
      todayEntry,
    };
  }

  if (!todayEntry || !todayEntry.isOpen) {
    return {
      isOpen: false,
      label: "Closed",
      detail: "Closed today — see the weekly schedule for upcoming stops.",
      todayEntry,
    };
  }

  const minutes = getMinutesInTz(now, config.timezone);
  const open = isWithinHours(minutes, todayEntry.hours);

  if (open) {
    return {
      isOpen: true,
      label: "Open now",
      detail: `Serving until ${formatHm(todayEntry.hours.close)}`,
      todayEntry,
    };
  }

  const openAt = parseHm(todayEntry.hours.open);
  if (minutes < openAt) {
    return {
      isOpen: false,
      label: "Closed",
      detail: `Opens today at ${formatHm(todayEntry.hours.open)}`,
      todayEntry,
    };
  }

  return {
    isOpen: false,
    label: "Closed",
    detail: `Closed for today · was open until ${formatHm(todayEntry.hours.close)}`,
    todayEntry,
  };
}

export function dayLabel(day: DayOfWeek): string {
  return day.charAt(0).toUpperCase() + day.slice(1);
}

export function orderedWeek(config: OperatingConfig): ScheduleEntry[] {
  // Monday-first for display
  const order: DayOfWeek[] = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];
  return order
    .map((d) => config.weeklySchedule.find((e) => e.day === d))
    .filter((e): e is ScheduleEntry => Boolean(e));
}

export function findLocation(
  locations: LocationStop[],
  id: string | undefined | null,
): LocationStop | null {
  if (!id) return null;
  return locations.find((l) => l.id === id) ?? null;
}

export function upcomingDaysFrom(
  config: OperatingConfig,
  from: Date = new Date(),
  count = 7,
): Array<{ dateLabel: string; entry: ScheduleEntry }> {
  const results: Array<{ dateLabel: string; entry: ScheduleEntry }> = [];
  for (let i = 0; i < 14 && results.length < count; i++) {
    const d = new Date(from.getTime() + i * 24 * 60 * 60 * 1000);
    const day = getDayOfWeekInTz(d, config.timezone);
    const entry = getScheduleForDay(config, day);
    if (!entry || !entry.isOpen) continue;
    const dateLabel = new Intl.DateTimeFormat("en-US", {
      timeZone: config.timezone,
      weekday: "short",
      month: "short",
      day: "numeric",
    }).format(d);
    results.push({ dateLabel, entry });
  }
  return results;
}

export { DAY_ORDER, formatHm };
