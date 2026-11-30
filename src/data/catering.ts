import type {
  CateringCategory,
  CateringEventType,
  CateringTrayItem,
} from "@/types";

export const cateringEventTypes: CateringEventType[] = [
  { id: "wedding", label: "Wedding" },
  { id: "birthday", label: "Birthday" },
  { id: "corporate", label: "Corporate" },
  { id: "private", label: "Private party" },
  { id: "other", label: "Other" },
];

export const cateringCategories: CateringCategory[] = [
  {
    id: "trays",
    name: "Catering Trays",
    description: "Half tray and full tray pricing from the Caribbean Dreamz flyer.",
    sortOrder: 1,
  },
  {
    id: "sides",
    name: "Sides & Pasta",
    description: "Tray sides and Caribbean Dreamz pasta for your spread.",
    sortOrder: 2,
  },
];

/** Tray pricing from the Caribbean Dreamz menu flyer. */
export const cateringTrayItems: CateringTrayItem[] = [
  // —— Catering trays ——
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    description: "BBQ, Jerk, or Fried.",
    halfTray: 130,
    fullTray: 260,
    categoryId: "trays",
    popular: true,
  },
  {
    id: "codfish-fritters",
    name: "Codfish Fritters",
    halfTray: 60,
    fullTray: 120,
    categoryId: "trays",
  },
  {
    id: "coconut-shrimp",
    name: "Coconut Shrimp",
    halfTray: 140,
    fullTray: 280,
    categoryId: "trays",
  },
  {
    id: "bbq-ribs",
    name: "BBQ Ribs",
    halfTray: 110,
    fullTray: 220,
    categoryId: "trays",
  },
  {
    id: "ackee-saltfish",
    name: "Ackee & Saltfish",
    halfTray: 125,
    fullTray: 250,
    categoryId: "trays",
  },
  {
    id: "salad-romaine",
    name: "Salad / Romaine",
    description:
      "Tomato, cucumber, peppers, croutons. Dressings: Ranch, French, Vinaigrette.",
    halfTray: 50,
    fullTray: 100,
    categoryId: "trays",
  },
  {
    id: "catering-oxtail",
    name: "Oxtail",
    halfTray: 140,
    fullTray: 280,
    categoryId: "trays",
    popular: true,
  },
  {
    id: "curry-goat",
    name: "Curry Goat",
    halfTray: 130,
    fullTray: 260,
    categoryId: "trays",
  },
  {
    id: "catering-curry-chicken",
    name: "Curry Chicken",
    halfTray: 70,
    fullTray: 140,
    categoryId: "trays",
  },
  {
    id: "catering-jerk-chicken",
    name: "Jerk Chicken",
    halfTray: 80,
    fullTray: 160,
    categoryId: "trays",
    popular: true,
  },
  {
    id: "catering-southern-fried",
    name: "Southern Fried Chicken",
    halfTray: 70,
    fullTray: 140,
    categoryId: "trays",
  },
  {
    id: "oven-bbq-chicken",
    name: "Oven Baked BBQ Chicken",
    halfTray: 70,
    fullTray: 140,
    categoryId: "trays",
  },
  {
    id: "catering-jerk-salmon",
    name: "Jerk Salmon",
    halfTray: 120,
    fullTray: 240,
    categoryId: "trays",
  },
  {
    id: "whiting",
    name: "Whiting",
    description: "Batter fried or broiled.",
    halfTray: 80,
    fullTray: 160,
    categoryId: "trays",
  },
  {
    id: "catering-snapper",
    name: "Snapper",
    halfTray: 140,
    fullTray: 280,
    categoryId: "trays",
  },
  {
    id: "catering-curry-shrimp",
    name: "Curry Shrimp",
    halfTray: 130,
    fullTray: 260,
    categoryId: "trays",
  },

  // —— Sides & pasta ——
  {
    id: "candied-yams",
    name: "Candied Yams",
    halfTray: 70,
    fullTray: 120,
    categoryId: "sides",
  },
  {
    id: "rice-and-peas",
    name: "Rice & Peas",
    halfTray: 50,
    fullTray: 100,
    categoryId: "sides",
  },
  {
    id: "sweet-plantains",
    name: "Sweet Plantains",
    halfTray: 50,
    fullTray: 100,
    categoryId: "sides",
  },
  {
    id: "garlic-mashed",
    name: "Garlic Mashed Potatoes",
    halfTray: 50,
    fullTray: 100,
    categoryId: "sides",
  },
  {
    id: "collard-greens",
    name: "Collard Greens",
    halfTray: 50,
    fullTray: 100,
    categoryId: "sides",
  },
  {
    id: "caribbean-dreamz-pasta",
    name: "Caribbean Dreamz Pasta",
    description: "Creamy Parmesan penne pasta.",
    halfTray: 70,
    fullTray: 140,
    categoryId: "sides",
    note:
      "Options listed on flyer: Vegetables, Chicken, Shrimp, Oxtails, Salmon. Per-protein pricing was not printed — confirm when ordering.",
  },
  {
    id: "cornbread",
    name: "Cornbread",
    halfTray: 40,
    fullTray: 80,
    categoryId: "sides",
  },
  {
    id: "mixed-vegetables",
    name: "Mixed Vegetables",
    description: "Broccoli, cauliflower, carrots, peppers.",
    halfTray: 50,
    fullTray: 100,
    categoryId: "sides",
  },
  {
    id: "mac-and-cheese",
    name: "Mac & Cheese",
    halfTray: 60,
    fullTray: 120,
    categoryId: "sides",
  },
  {
    id: "white-rice",
    name: "White Rice",
    halfTray: 35,
    fullTray: 70,
    categoryId: "sides",
  },
];

export const cateringIntro = {
  headline: "Bring Caribbean Dreamz to your people",
  subhead:
    "Half-tray and full-tray catering for weddings, birthdays, corporate lunches, and private parties. Call 631-452-3383 to lock in your menu.",
  highlights: [
    "Half tray & full tray pricing",
    "Jamaican classics + sides & pasta",
    "Travel radius TBD — confirm when booking",
  ],
};
