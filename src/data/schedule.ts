import type { OperatingConfig } from "@/types";

/**
 * Mon–Fri: Kings County Hospital, 451 Clarkson Ave, Brooklyn — 8:00 AM–6:00 PM
 * Saturday: Nostrand Ave & Herkimer St — 8:00 AM–6:00 PM
 * Sunday: Closed
 */
export const operatingConfig: OperatingConfig = {
  timezone: "America/New_York",
  defaultLocationId: "kings-county-hospital",
  weeklySchedule: [
    {
      id: "mon",
      day: "monday",
      locationId: "kings-county-hospital",
      hours: { open: "08:00", close: "18:00" },
      isOpen: true,
      label: "Kings County Hospital",
    },
    {
      id: "tue",
      day: "tuesday",
      locationId: "kings-county-hospital",
      hours: { open: "08:00", close: "18:00" },
      isOpen: true,
      label: "Kings County Hospital",
    },
    {
      id: "wed",
      day: "wednesday",
      locationId: "kings-county-hospital",
      hours: { open: "08:00", close: "18:00" },
      isOpen: true,
      label: "Kings County Hospital",
    },
    {
      id: "thu",
      day: "thursday",
      locationId: "kings-county-hospital",
      hours: { open: "08:00", close: "18:00" },
      isOpen: true,
      label: "Kings County Hospital",
    },
    {
      id: "fri",
      day: "friday",
      locationId: "kings-county-hospital",
      hours: { open: "08:00", close: "18:00" },
      isOpen: true,
      label: "Kings County Hospital",
    },
    {
      id: "sat",
      day: "saturday",
      locationId: "nostrand-herkimer",
      hours: { open: "08:00", close: "18:00" },
      isOpen: true,
      label: "Nostrand & Herkimer",
    },
    {
      id: "sun",
      day: "sunday",
      locationId: "jamaica-linden",
      hours: { open: "08:00", close: "18:00" },
      isOpen: false,
      label: "Closed",
    },
  ],
  announcementOverride: undefined,
};
