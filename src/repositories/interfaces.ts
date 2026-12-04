/**
 * Repository interfaces for a future Supabase + client dashboard.
 * Local implementations currently read from src/data/*.
 *
 * FUTURE integrations (stubs only — not live):
 * - Supabase tables: menu_items, categories, locations, schedules,
 *   announcements, catering_inquiries, gallery_assets
 * - Auth-gated /admin dashboard for staff edits
 * - Real-time availability / sold-out flags
 * - No live payments in v1
 */

import type {
  AboutContent,
  Branding,
  CateringEventType,
  CateringPackage,
  CateringTrayItem,
  ContactInfo,
  EventAppearance,
  GalleryImage,
  LocationStop,
  MenuCategory,
  MenuItem,
  NavItem,
  OperatingConfig,
  SpecialtyPastaOption,
  Testimonial,
} from "@/types";

export interface BrandingRepository {
  getBranding(): Promise<Branding>;
  getNavigation(): Promise<NavItem[]>;
}

export interface MenuRepository {
  getCategories(): Promise<MenuCategory[]>;
  getItems(): Promise<MenuItem[]>;
  getFeaturedItems(): Promise<MenuItem[]>;
  getSpecialtyPasta(): Promise<SpecialtyPastaOption[]>;
}

export interface LocationRepository {
  getLocations(): Promise<LocationStop[]>;
  getLocationById(id: string): Promise<LocationStop | null>;
  getEvents(): Promise<EventAppearance[]>;
}

export interface ScheduleRepository {
  getOperatingConfig(): Promise<OperatingConfig>;
}

export interface CateringRepository {
  getPackages(): Promise<CateringPackage[]>;
  getTrayItems(): Promise<CateringTrayItem[]>;
  getSides(): Promise<CateringTrayItem[]>;
  getAllTrayItems(): Promise<CateringTrayItem[]>;
  getEventTypes(): Promise<CateringEventType[]>;
  /**
   * STUB — mock only. Future: insert into Supabase catering_inquiries.
   * Do NOT POST to a real endpoint from the UI yet.
   */
  submitInquiry(payload: CateringInquiryInput): Promise<{ ok: true; id: string }>;
}

export interface CateringInquiryInput {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  location?: string;
  guestCount: number;
  eventType: string;
  preferredMenuItems?: string;
  trayPreference?: string;
  details: string;
}

export interface ContentRepository {
  getTestimonials(): Promise<Testimonial[]>;
  getGallery(): Promise<GalleryImage[]>;
  getAbout(): Promise<AboutContent>;
  getContact(): Promise<ContactInfo>;
}

export interface DataRepositories {
  branding: BrandingRepository;
  menu: MenuRepository;
  locations: LocationRepository;
  schedule: ScheduleRepository;
  catering: CateringRepository;
  content: ContentRepository;
}
