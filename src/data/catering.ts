import type { CateringPackage, CateringEventType } from "@/types";

export const cateringEventTypes: CateringEventType[] = [
  { id: "wedding", label: "Wedding" },
  { id: "birthday", label: "Birthday" },
  { id: "corporate", label: "Corporate" },
  { id: "private", label: "Private party" },
  { id: "other", label: "Other" },
];

/** Placeholder packages — pricing is illustrative only. */
export const cateringPackages: CateringPackage[] = [
  {
    id: "block-party",
    name: "Block Party",
    guestRange: "25–40 guests",
    priceFrom: 850,
    description:
      "A focused menu of two handhelds, one side, and drinks service for intimate gatherings.",
    includes: [
      "2-hour service window",
      "Two signature handhelds",
      "One shareable side",
      "Disposable serviceware",
    ],
  },
  {
    id: "street-feast",
    name: "Street Feast",
    guestRange: "40–80 guests",
    priceFrom: 1600,
    description:
      "Our most-requested placeholder package for birthdays and office lunches.",
    includes: [
      "3-hour service window",
      "Three handhelds + one bowl",
      "Two sides",
      "Staffed service window",
      "Setup & breakdown",
    ],
    popular: true,
  },
  {
    id: "full-takeover",
    name: "Full Takeover",
    guestRange: "80–150 guests",
    priceFrom: 3200,
    description:
      "Truck on-site for weddings and large private events. Custom menu planning included.",
    includes: [
      "Up to 4-hour service",
      "Custom menu consult",
      "Full truck presence",
      "Dedicated event lead",
      "Travel within metro area",
    ],
  },
];

export const cateringIntro = {
  headline: "Bring Ann's to your people",
  subhead:
    "Weddings, birthdays, corporate lunches, and private parties — placeholder packages ready to replace with real rates.",
  highlights: [
    "On-site truck or drop-off formats",
    "Customizable menus for dietary needs",
    "Metro NYC travel (placeholder radius)",
  ],
};
