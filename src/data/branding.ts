import type { Branding, SiteSeo, AnalyticsConfig, NavItem } from "@/types";
import { resolveSiteUrl } from "@/lib/site-url";

export const branding: Branding = {
  name: "Caribbean Dreamz Jamaican Food",
  shortName: "Caribbean Dreamz",
  legalName: "Caribbean Dreamz LLC",
  tagline: "We Cater for All Occasions",
  description:
    "Caribbean Dreamz Jamaican Food — authentic Jamaican plates, catering trays, and Creamy Parmesan Penne. Call (631) 452-3383 to order or plan your event.",
  logoText: "Caribbean Dreamz",
  logoSrc: "/images/logo.webp",
};

export const navigation: NavItem[] = [
  { label: "Menu", href: "/menu" },
  { label: "Locations", href: "/locations" },
  { label: "Catering", href: "/catering" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const siteSeo: SiteSeo = {
  siteUrl: resolveSiteUrl(),
  defaultTitle: "Caribbean Dreamz Jamaican Food | We Cater for All Occasions",
  titleTemplate: "%s | Caribbean Dreamz Jamaican Food",
  description:
    "Caribbean Dreamz Jamaican Food — oxtail, jerk chicken, curry goat, seafood, and catering trays. Call (631) 452-3383.",
  ogImage: "/images/logo-og.webp",
  locale: "en_US",
};

export const analyticsConfig: AnalyticsConfig = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? null,
  enabled: false,
};
