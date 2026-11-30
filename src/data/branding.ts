import type { Branding, SiteSeo, AnalyticsConfig, NavItem } from "@/types";
import { resolveSiteUrl } from "@/lib/site-url";

export const branding: Branding = {
  name: "Caribbean Dreamz",
  shortName: "Dreamz",
  legalName: "Caribbean Dreamz Jamaican Food",
  tagline: "Jamaican food. Bold spice. Real plates.",
  description:
    "Caribbean Dreamz serves Jamaican classics — oxtail, jerk chicken, curry, snapper, and more — plus half- and full-tray catering for gatherings of every size.",
  logoText: "CARIBBEAN DREAMZ",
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
  defaultTitle: "Caribbean Dreamz | Jamaican Food",
  titleTemplate: "%s | Caribbean Dreamz",
  description:
    "Caribbean Dreamz Jamaican Food — oxtail, jerk chicken, curry, snapper, and catering trays. Call 631-452-3383.",
  ogImage: "/menu/caribbean-dreamz-menu.jpg",
  locale: "en_US",
};

export const analyticsConfig: AnalyticsConfig = {
  // STUB: wire NEXT_PUBLIC_GA_MEASUREMENT_ID + enable when analytics go live
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? null,
  enabled: false,
};
