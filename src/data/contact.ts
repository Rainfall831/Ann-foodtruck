import type { ContactInfo } from "@/types";

export const contact: ContactInfo = {
  phone: "(631) 452-3383",
  phoneHref: "tel:+16314523383",
  // TBD — client email not provided yet
  email: "email TBD",
  // Ordering CTA — use on-site contact until Toast/Square (or similar) is wired
  orderUrl: "/contact",
  social: {
    // TBD — social profiles not provided yet
    instagram: "#social-tbd",
    facebook: "#social-tbd",
    twitter: "#social-tbd",
    tiktok: "#social-tbd",
  },
  responseNote:
    "Call 631-452-3383 to order or inquire. Email and social profiles TBD — not provided yet.",
};
