import type { Testimonial } from "@/types";

/**
 * SAMPLE / PLACEHOLDER testimonials only.
 * Never present these as verified customer reviews.
 */
export const testimonials: Testimonial[] = [
  {
    id: "sample-1",
    quote:
      "The brisket taco stopped our whole lunch walk. Bold, smoky, and gone too fast.",
    attribution: "Jordan M.",
    context: "Sample lunch guest",
    isPlaceholder: true,
  },
  {
    id: "sample-2",
    quote:
      "We booked the truck for a birthday block party — easy planning and a line that never quit.",
    attribution: "Samira K.",
    context: "Sample catering host",
    isPlaceholder: true,
  },
  {
    id: "sample-3",
    quote:
      "Harissa chicken bowl is my weekly reset. Heat, crunch, and zero fuss at the curb.",
    attribution: "Alex R.",
    context: "Sample regular",
    isPlaceholder: true,
  },
];
