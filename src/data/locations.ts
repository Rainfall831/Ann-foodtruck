import type { LocationStop, EventAppearance } from "@/types";

export const locations: LocationStop[] = [
  {
    id: "riverfront-plaza",
    name: "Riverfront Plaza",
    address: "120 Harbor Way",
    city: "Brooklyn",
    state: "NY",
    zip: "11201",
    neighborhood: "DUMBO",
    notes: "Near the ferry landing. Look for the orange awning.",
    geo: { lat: 40.7033, lng: -73.9881 },
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=120+Harbor+Way+Brooklyn+NY",
  },
  {
    id: "midtown-lunch-lot",
    name: "Midtown Lunch Lot",
    address: "450 W 38th St",
    city: "New York",
    state: "NY",
    zip: "10018",
    neighborhood: "Hell's Kitchen",
    notes: "Weekday lunch service only. Placeholder lot.",
    geo: { lat: 40.7565, lng: -73.995 },
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=450+W+38th+St+New+York+NY",
  },
  {
    id: "prospect-park-west",
    name: "Prospect Park West",
    address: "95 Prospect Park W",
    city: "Brooklyn",
    state: "NY",
    zip: "11215",
    neighborhood: "Park Slope",
    notes: "Weekend brunch stretch along the park.",
    geo: { lat: 40.666, lng: -73.975 },
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=95+Prospect+Park+W+Brooklyn+NY",
  },
  {
    id: "astoria-market",
    name: "Astoria Night Market",
    address: "31-00 47th Ave",
    city: "Queens",
    state: "NY",
    zip: "11101",
    neighborhood: "Long Island City",
    notes: "Evening market row — placeholder stop.",
    geo: { lat: 40.742, lng: -73.935 },
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=31-00+47th+Ave+Queens+NY",
  },
];

/** Festivals and special events — all placeholder dates. */
export const events: EventAppearance[] = [
  {
    id: "brooklyn-bite-fest",
    name: "Brooklyn Bite Fest",
    date: "2026-04-12",
    locationName: "Industry City Yard",
    address: "220 36th St, Brooklyn, NY",
    hours: { open: "11:00", close: "20:00" },
    description:
      "Sample festival booking — swap with confirmed appearances from the client calendar.",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Industry+City+Brooklyn",
  },
  {
    id: "queens-night-market",
    name: "Queens Night Market Guest Spot",
    date: "2026-05-03",
    locationName: "Flushing Meadows Corona Park",
    address: "Flushing Meadows Corona Park, Queens, NY",
    hours: { open: "17:00", close: "23:00" },
    description:
      "Placeholder evening market appearance for schedule demos.",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Queens+Night+Market",
  },
  {
    id: "corporate-campus-day",
    name: "Tech Campus Lunch Takeover",
    date: "2026-05-21",
    locationName: "Private campus — invite only",
    address: "Details shared with registered guests",
    hours: { open: "11:30", close: "14:30" },
    description:
      "Example private booking slot. Not a public stop.",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=New+York+NY",
  },
];
