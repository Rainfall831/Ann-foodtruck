import type { Branding, SiteSeo, AnalyticsConfig, NavItem } from "@/types";
import { resolveSiteUrl } from "@/lib/site-url";

export const branding: Branding = {
  name: "Ann's",
  shortName: "Ann's",
  legalName: "Ann's Food Truck LLC",
  tagline: "Bold street food. Wherever the truck lands.",
  description:
    "Ann's is a rolling kitchen serving fire-kissed plates, seasonal specials, and big flavor from the curb. Placeholder business copy — swap with the real brand story anytime.",
  logoText: "ANN'S",
  logoSrc: null,
};

export const navigation: NavItem[] = [
  { label: "Menu", href: "/menu" },
  { label: "Locations", href: "/locations" },
  { label: "Catering", href: "/catering" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const siteSeo: SiteSeo = {
  // Production: NEXT_PUBLIC_SITE_URL (or Netlify URL) — never leave example.com live
  siteUrl: resolveSiteUrl(),
  defaultTitle: "Ann's Food Truck | Bold Street Food",
  titleTemplate: "%s | Ann's Food Truck",
  description:
    "Find Ann's food truck for bold street food, weekly locations, catering, and seasonal specials. Placeholder site ready for real business details.",
  ogImage:
    "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?auto=format&fit=crop&w=1200&q=80",
  locale: "en_US",
};

export const analyticsConfig: AnalyticsConfig = {
  // STUB: wire NEXT_PUBLIC_GA_MEASUREMENT_ID + enable when analytics go live
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? null,
  enabled: false,
};
