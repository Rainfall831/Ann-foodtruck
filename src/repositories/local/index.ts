import {
  aboutContent,
  allCateringTrayItems,
  branding,
  cateringEventTypes,
  cateringPackages,
  cateringSides,
  cateringTrayItems,
  contact,
  events,
  galleryImages,
  locations,
  menuCategories,
  menuItems,
  navigation,
  operatingConfig,
  specialtyPasta,
  testimonials,
} from "@/data";
import type {
  BrandingRepository,
  CateringInquiryInput,
  CateringRepository,
  ContentRepository,
  DataRepositories,
  LocationRepository,
  MenuRepository,
  ScheduleRepository,
} from "@/repositories/interfaces";

const brandingRepo: BrandingRepository = {
  async getBranding() {
    return branding;
  },
  async getNavigation() {
    return navigation;
  },
};

const menuRepo: MenuRepository = {
  async getCategories() {
    return [...menuCategories].sort((a, b) => a.sortOrder - b.sortOrder);
  },
  async getItems() {
    return menuItems;
  },
  async getFeaturedItems() {
    return menuItems.filter((i) => i.featured && !i.soldOut);
  },
  async getSpecialtyPasta() {
    return specialtyPasta;
  },
};

const locationRepo: LocationRepository = {
  async getLocations() {
    return locations;
  },
  async getLocationById(id) {
    return locations.find((l) => l.id === id) ?? null;
  },
  async getEvents() {
    return events;
  },
};

const scheduleRepo: ScheduleRepository = {
  async getOperatingConfig() {
    return operatingConfig;
  },
};

const cateringRepo: CateringRepository = {
  async getPackages() {
    return cateringPackages;
  },
  async getTrayItems() {
    return cateringTrayItems;
  },
  async getSides() {
    return cateringSides;
  },
  async getAllTrayItems() {
    return allCateringTrayItems;
  },
  async getEventTypes() {
    return cateringEventTypes;
  },
  async submitInquiry(payload: CateringInquiryInput) {
    // MOCK SUBMIT ONLY — no network call.
    // FUTURE: await supabase.from("catering_inquiries").insert(payload)
    void payload;
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true as const, id: `mock_${Date.now()}` };
  },
};

const contentRepo: ContentRepository = {
  async getTestimonials() {
    return testimonials;
  },
  async getGallery() {
    return galleryImages;
  },
  async getAbout() {
    return aboutContent;
  },
  async getContact() {
    return contact;
  },
};

/** Local / file-backed repositories (current production data source). */
export const localRepositories: DataRepositories = {
  branding: brandingRepo,
  menu: menuRepo,
  locations: locationRepo,
  schedule: scheduleRepo,
  catering: cateringRepo,
  content: contentRepo,
};
