import type { LocationStop, EventAppearance } from "@/types";

export const locations: LocationStop[] = [
  {
    id: "jamaica-linden",
    name: "Caribbean Dreamz LLC — Office",
    address: "190-19 Linden Boulevard",
    city: "Jamaica",
    state: "NY",
    zip: "11412",
    neighborhood: "Jamaica",
    notes:
      "Business mailing address for Caribbean Dreamz LLC. Office hours Mon–Fri 9:00 AM–6:00 PM; closed Sat–Sun.",
    geo: { lat: 40.6935, lng: -73.769 },
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=190-19+Linden+Boulevard+Jamaica+NY+11412",
  },
  {
    id: "kings-county-hospital",
    name: "Kings County Hospital",
    address: "451 Clarkson Ave",
    city: "Brooklyn",
    state: "NY",
    zip: "11203",
    neighborhood: "East Flatbush",
    notes: "Weekday truck stop — Monday through Friday, 8:00 AM–6:00 PM.",
    geo: { lat: 40.6565, lng: -73.9442 },
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=451+Clarkson+Ave+Brooklyn+NY",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1272.6083023620051!2d-73.94558318768442!3d40.65656602495697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25cfc54df183b%3A0xd13d96d4f3f8cf8a!2sNYC%20Health%20%2B%20Hospitals%2FKings%20County!5e0!3m2!1sen!2sus!4v1796235285288!5m2!1sen!2sus",
  },
  {
    id: "nostrand-herkimer",
    name: "Nostrand Ave & Herkimer St",
    address: "Intersection of Nostrand Ave & Herkimer St",
    city: "Brooklyn",
    state: "NY",
    zip: "11233",
    neighborhood: "Bedford-Stuyvesant",
    notes: "Saturday truck stop — 8:00 AM–6:00 PM.",
    geo: { lat: 40.6782, lng: -73.9498 },
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Nostrand+Ave+and+Herkimer+St+Brooklyn+NY",
  },
];

/** Special appearances — add confirmed bookings as they come in. */
export const events: EventAppearance[] = [];
