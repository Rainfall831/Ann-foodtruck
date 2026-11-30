/** Shared domain types for Caribbean Dreamz.
 * Designed so a future Supabase-backed repository can return the same shapes.
 */

export type DietaryLabel =
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "spicy"
  | "dairy-free"
  | "nut-free";

export type DayOfWeek =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface Branding {
  name: string;
  shortName: string;
  legalName: string;
  tagline: string;
  description: string;
  logoText: string;
  /** Placeholder until a real logo asset is provided */
  logoSrc: string | null;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  twitter: string;
  tiktok: string;
  yelp?: string;
}

export interface ContactInfo {
  phone: string;
  phoneHref: string;
  email: string;
  /** External ordering URL — placeholder until a real vendor is chosen */
  orderUrl: string;
  social: SocialLinks;
  responseNote: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface MenuSizeTier {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  /** Primary / lowest price (also used when sizes is absent) */
  price: number;
  /** Optional plate size tiers — when set, UI shows every tier */
  sizes?: MenuSizeTier[];
  categoryId: string;
  imageSrc: string;
  imageAlt: string;
  dietary: DietaryLabel[];
  featured?: boolean;
  seasonal?: boolean;
  soldOut?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  sortOrder: number;
}

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface LocationStop {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  neighborhood?: string;
  notes?: string;
  geo: GeoPoint;
  /** Google Maps / Apple Maps directions URL */
  directionsUrl: string;
}

export interface TimeRange {
  /** 24h "HH:mm" in the business timezone */
  open: string;
  close: string;
}

export interface ScheduleEntry {
  id: string;
  day: DayOfWeek;
  locationId: string;
  hours: TimeRange;
  /** If false, truck is closed that day regardless of hours */
  isOpen: boolean;
  label?: string;
}

export interface EventAppearance {
  id: string;
  name: string;
  date: string; // ISO date YYYY-MM-DD
  locationName: string;
  address: string;
  hours: TimeRange;
  description: string;
  directionsUrl: string;
}

export interface OperatingConfig {
  /** IANA timezone used for open/closed calculations */
  timezone: string;
  weeklySchedule: ScheduleEntry[];
  /** Location shown as "today" when schedule matches; otherwise null */
  defaultLocationId: string;
  announcementOverride?: {
    message: string;
    /** When set, forces open/closed display regardless of schedule */
    forceStatus?: "open" | "closed";
  };
}

/** Half / full tray catering line item from the client flyer */
export interface CateringTrayItem {
  id: string;
  name: string;
  description?: string;
  halfTray: number;
  fullTray: number;
  categoryId: string;
  popular?: boolean;
  note?: string;
}

export interface CateringCategory {
  id: string;
  name: string;
  description?: string;
  sortOrder: number;
}

/** @deprecated Prefer CateringTrayItem — kept for gradual migration */
export interface CateringPackage {
  id: string;
  name: string;
  guestRange: string;
  priceFrom: number;
  description: string;
  includes: string[];
  popular?: boolean;
}

export interface CateringEventType {
  id: string;
  label: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  attribution: string;
  context: string;
  /** Always true for sample content — UI must label as placeholder */
  isPlaceholder: true;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "food" | "truck" | "prep" | "events";
  width: number;
  height: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
}

export interface AboutContent {
  story: string[];
  mission: string;
  philosophy: string[];
  team: TeamMember[];
  kitchenPhotos: GalleryImage[];
}

export interface SiteSeo {
  siteUrl: string;
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  ogImage: string;
  locale: string;
}

export interface AnalyticsConfig {
  /** Stub — set NEXT_PUBLIC_GA_MEASUREMENT_ID when ready */
  gaMeasurementId: string | null;
  enabled: boolean;
}
