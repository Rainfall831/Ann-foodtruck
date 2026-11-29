import type { OperatingConfig } from "@/types";

/**
 * Weekly operating schedule in America/New_York.
 * Replace hours/locations without touching UI components.
 */
export const operatingConfig: OperatingConfig = {
  timezone: "America/New_York",
  defaultLocationId: "riverfront-plaza",
  weeklySchedule: [
    {
      id: "mon",
      day: "monday",
      locationId: "midtown-lunch-lot",
      hours: { open: "11:00", close: "15:00" },
      isOpen: true,
      label: "Lunch rush",
    },
    {
      id: "tue",
      day: "tuesday",
      locationId: "midtown-lunch-lot",
      hours: { open: "11:00", close: "15:00" },
      isOpen: true,
      label: "Lunch rush",
    },
    {
      id: "wed",
      day: "wednesday",
      locationId: "midtown-lunch-lot",
      hours: { open: "11:00", close: "15:00" },
      isOpen: true,
      label: "Lunch rush",
    },
    {
      id: "thu",
      day: "thursday",
      locationId: "astoria-market",
      hours: { open: "16:00", close: "21:00" },
      isOpen: true,
      label: "Evening market",
    },
    {
      id: "fri",
      day: "friday",
      locationId: "riverfront-plaza",
      hours: { open: "11:00", close: "20:00" },
      isOpen: true,
      label: "Riverfront all day",
    },
    {
      id: "sat",
      day: "saturday",
      locationId: "prospect-park-west",
      hours: { open: "10:00", close: "18:00" },
      isOpen: true,
      label: "Park brunch & lunch",
    },
    {
      id: "sun",
      day: "sunday",
      locationId: "prospect-park-west",
      hours: { open: "10:00", close: "16:00" },
      isOpen: true,
      label: "Sunday park service",
    },
  ],
  // Optional banner override for weather / private events — leave undefined for schedule-driven status
  announcementOverride: undefined,
};
