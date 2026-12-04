import type {
  CateringEventType,
  CateringPackage,
  CateringTrayItem,
} from "@/types";

export const cateringEventTypes: CateringEventType[] = [
  { id: "wedding", label: "Wedding" },
  { id: "birthday", label: "Birthday" },
  { id: "corporate", label: "Corporate" },
  { id: "private", label: "Private party" },
  { id: "other", label: "Other" },
];

/** Display order for catering tray sections */
export const cateringTrayCategoryOrder = [
  "appetizers",
  "salads",
  "chicken",
  "meat",
  "seafood",
  "sides",
] as const;

export const cateringTrayCategoryLabels: Record<
  (typeof cateringTrayCategoryOrder)[number],
  string
> = {
  appetizers: "Appetizers",
  salads: "Salads",
  chicken: "Chicken",
  meat: "Meat",
  seafood: "Seafood",
  sides: "Sides",
};

/** 16 tray entrees / apps / salads from the official catering board */
export const cateringTrayItems: CateringTrayItem[] = [
  {
    id: "tray-chicken-wings",
    name: "Chicken Wings",
    halfTray: 130,
    fullTray: 260,
    category: "appetizers",
    prepOptions: ["BBQ", "Jerk", "Fried"],
  },
  {
    id: "tray-codfish-fritters",
    name: "Codfish Fritters",
    halfTray: 60,
    fullTray: 120,
    category: "appetizers",
  },
  {
    id: "tray-coconut-shrimp",
    name: "Coconut Shrimp",
    halfTray: 140,
    fullTray: 280,
    category: "appetizers",
  },
  {
    id: "tray-bbq-ribs",
    name: "BBQ Ribs",
    halfTray: 110,
    fullTray: 220,
    category: "appetizers",
  },
  {
    id: "tray-ackee-saltfish",
    name: "Ackee & Saltfish",
    halfTray: 125,
    fullTray: 250,
    category: "appetizers",
  },
  {
    id: "tray-romaine-salad",
    name: "Romaine Salad",
    description: "Tomato, cucumber, peppers, croutons",
    halfTray: 50,
    fullTray: 100,
    category: "salads",
    prepOptions: ["Ranch", "French", "Vinaigrette"],
  },
  {
    id: "tray-curry-chicken",
    name: "Curry Chicken",
    halfTray: 70,
    fullTray: 140,
    category: "chicken",
  },
  {
    id: "tray-jerk-chicken",
    name: "Jerk Chicken",
    halfTray: 80,
    fullTray: 160,
    category: "chicken",
  },
  {
    id: "tray-southern-fried-chicken",
    name: "Southern Fried Chicken",
    halfTray: 70,
    fullTray: 140,
    category: "chicken",
  },
  {
    id: "tray-bbq-chicken",
    name: "Oven Baked BBQ Chicken",
    halfTray: 70,
    fullTray: 140,
    category: "chicken",
  },
  {
    id: "tray-oxtail",
    name: "Oxtail",
    halfTray: 140,
    fullTray: 280,
    category: "meat",
  },
  {
    id: "tray-curry-goat",
    name: "Curry Goat",
    halfTray: 130,
    fullTray: 260,
    category: "meat",
  },
  {
    id: "tray-jerk-salmon",
    name: "Jerk Salmon",
    halfTray: 120,
    fullTray: 240,
    category: "seafood",
  },
  {
    id: "tray-whiting",
    name: "Whiting",
    halfTray: 80,
    fullTray: 160,
    category: "seafood",
    prepOptions: ["Batter fried", "Broiled"],
  },
  {
    id: "tray-snapper",
    name: "Snapper",
    halfTray: 140,
    fullTray: 280,
    category: "seafood",
  },
  {
    id: "tray-curry-shrimp",
    name: "Curry Shrimp",
    halfTray: 130,
    fullTray: 260,
    category: "seafood",
  },
];

/** 10 catering sides — separate list for the Sides section */
export const cateringSides: CateringTrayItem[] = [
  {
    id: "tray-candied-yams",
    name: "Candied Yams",
    halfTray: 70,
    fullTray: 120,
    category: "sides",
  },
  {
    id: "tray-rice-peas",
    name: "Rice & Peas",
    halfTray: 50,
    fullTray: 100,
    category: "sides",
  },
  {
    id: "tray-sweet-plantains",
    name: "Sweet Plantains",
    halfTray: 50,
    fullTray: 100,
    category: "sides",
  },
  {
    id: "tray-garlic-mash",
    name: "Garlic Mashed Potatoes",
    halfTray: 50,
    fullTray: 100,
    category: "sides",
  },
  {
    id: "tray-collard-greens",
    name: "Collard Greens",
    halfTray: 50,
    fullTray: 100,
    category: "sides",
  },
  {
    id: "tray-cd-pasta",
    name: "Caribbean Dreamz Pasta",
    halfTray: 70,
    fullTray: 140,
    category: "sides",
  },
  {
    id: "tray-cornbread",
    name: "Cornbread",
    halfTray: 40,
    fullTray: 80,
    category: "sides",
  },
  {
    id: "tray-mixed-veg",
    name: "Mixed Vegetables",
    description: "Broccoli, cauliflower, carrots, peppers",
    halfTray: 50,
    fullTray: 100,
    category: "sides",
  },
  {
    id: "tray-mac-cheese",
    name: "Mac & Cheese",
    halfTray: 60,
    fullTray: 120,
    category: "sides",
  },
  {
    id: "tray-white-rice",
    name: "White Rice",
    halfTray: 35,
    fullTray: 70,
    category: "sides",
  },
];

/** All priced trays (entrees/apps + sides) for estimators and lookups */
export const allCateringTrayItems: CateringTrayItem[] = [
  ...cateringTrayItems,
  ...cateringSides,
];

/** Kept for data compatibility — not shown as primary catering UX */
export const cateringPackages: CateringPackage[] = [
  {
    id: "drop-off",
    name: "Drop-Off Trays",
    guestRange: "Small gatherings",
    priceFrom: 35,
    description:
      "Half and full trays ready for pickup or drop-off — build your own spread from the catering board.",
    includes: [
      "Half & full tray pricing",
      "Mains, apps, and sides",
      "Great for birthdays and office lunches",
    ],
  },
  {
    id: "full-spread",
    name: "Full Spread",
    guestRange: "Medium to large events",
    priceFrom: 400,
    description:
      "A complete Jamaican feast with entrees, apps, and sides. We’ll help you size trays for your headcount.",
    includes: [
      "Menu planning help",
      "Mix of meat, seafood & sides",
      "Half / full tray options",
    ],
    popular: true,
  },
  {
    id: "all-occasions",
    name: "All Occasions",
    guestRange: "Weddings & large parties",
    priceFrom: 800,
    description:
      "We cater for all occasions — custom tray mixes for weddings, reunions, and big celebrations.",
    includes: [
      "Custom tray selection",
      "Seafood & specialty items",
      "Call to plan your menu",
    ],
  },
];

export const cateringIntro = {
  headline: "Authentic Jamaican Catering for Every Occasion",
  slogan: "We Cater for All Occasions",
  subhead:
    "Half trays and full trays of Jamaican favorites — wings, oxtail, jerk, seafood, and sides. Call (631) 452-3383 or email support@caribbeandreamzllc.com to plan your event.",
  highlights: [
    "Half tray & full tray pricing",
    "Appetizers, salads, chicken, meat, seafood & sides",
    "Weddings, birthdays, corporate & private parties",
  ],
};
