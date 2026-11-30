import type { Testimonial } from "@/types";

/**
 * SAMPLE / PLACEHOLDER testimonials only.
 * Never present these as verified customer reviews.
 * Retitled for Caribbean Dreamz brand; still marked as samples.
 */
export const testimonials: Testimonial[] = [
  {
    id: "sample-1",
    quote:
      "The oxtail plate hit every note — tender, rich, and gone before we left the table.",
    attribution: "Jordan M.",
    context: "Sample guest · not a verified review",
    isPlaceholder: true,
  },
  {
    id: "sample-2",
    quote:
      "We ordered jerk chicken and curry goat trays for a birthday — easy ordering and a spread that disappeared.",
    attribution: "Samira K.",
    context: "Sample catering host · not a verified review",
    isPlaceholder: true,
  },
  {
    id: "sample-3",
    quote:
      "Jerk salmon and curry shrimp are my weekly reset. Spice, comfort, and zero fuss.",
    attribution: "Alex R.",
    context: "Sample regular · not a verified review",
    isPlaceholder: true,
  },
];
