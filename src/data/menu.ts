import type { MenuCategory, MenuItem, SpecialtyPastaOption } from "@/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "mains",
    name: "Main Dishes",
    description: "Jamaican classics from the Caribbean Dreamz kitchen",
    sortOrder: 1,
  },
];

/** Official truck menu from the printed flyer — dual prices have no portion labels yet. */
export const menuItems: MenuItem[] = [
  {
    id: "oxtail",
    name: "Oxtail",
    description: "Slow-braised oxtail in rich gravy",
    accompaniments: "Rice & peas and collard greens",
    price: 18,
    priceMax: 22,
    categoryId: "mains",
    filterTags: ["meat"],
    dietary: [],
    featured: true,
  },
  {
    id: "goat",
    name: "Goat",
    description: "Tender goat simmered in Caribbean curry",
    accompaniments: "Rice & peas and steamed vegetables",
    price: 15,
    priceMax: 18,
    categoryId: "mains",
    filterTags: ["meat"],
    dietary: [],
    featured: true,
  },
  {
    id: "jerk-chicken",
    name: "Jerk Chicken",
    description: "Island-spiced jerk chicken",
    accompaniments: "Rice & peas and collard greens",
    price: 14,
    priceMax: 18,
    categoryId: "mains",
    filterTags: ["chicken"],
    dietary: [],
    featured: true,
  },
  {
    id: "southern-fried-chicken",
    name: "Southern Fried Chicken",
    description: "Crispy golden fried chicken",
    accompaniments: "Macaroni & cheese and rice & peas",
    price: 18,
    categoryId: "mains",
    filterTags: ["chicken"],
    dietary: [],
  },
  {
    id: "curry-chicken",
    name: "Curry Chicken",
    description: "Bone-in chicken in fragrant curry sauce",
    accompaniments: "White rice and cabbage",
    price: 10,
    priceMax: 16,
    categoryId: "mains",
    filterTags: ["chicken"],
    dietary: [],
  },
  {
    id: "bbq-chicken",
    name: "BBQ Chicken",
    description: "Chicken finished with BBQ glaze",
    accompaniments: "Rice & peas and collard greens",
    price: 18,
    categoryId: "mains",
    filterTags: ["chicken"],
    dietary: [],
  },
  {
    id: "caribbean-dreamz-snapper",
    name: "Caribbean Dreamz Snapper",
    description: "Whole snapper, stewed or escovitch",
    accompaniments: "White rice and cabbage",
    price: 20,
    categoryId: "mains",
    filterTags: ["seafood"],
    dietary: [],
  },
  {
    id: "jerk-salmon",
    name: "Jerk Salmon",
    description: "Jerk-seasoned salmon fillet",
    accompaniments: "Rice & peas and cabbage",
    price: 20,
    categoryId: "mains",
    filterTags: ["seafood"],
    dietary: [],
  },
  {
    id: "curry-shrimp",
    name: "Curry Shrimp",
    description: "Shrimp in Caribbean curry sauce",
    accompaniments: "White rice and garlic-sautéed cabbage",
    price: 18,
    categoryId: "mains",
    filterTags: ["seafood"],
    dietary: [],
  },
  {
    id: "brown-stew-chicken",
    name: "Brown Stew Chicken",
    description: "Chicken simmered in savory brown stew gravy",
    accompaniments: "Rice & peas and cabbage",
    price: 10,
    priceMax: 15,
    categoryId: "mains",
    filterTags: ["chicken"],
    dietary: [],
  },
];

/** Creamy Parmesan Penne — flyer lists options with no prices. */
export const specialtyPasta: SpecialtyPastaOption[] = [
  { id: "pasta-vegetable", name: "Vegetables", pricingLabel: "Contact for Pricing" },
  { id: "pasta-chicken", name: "Chicken", pricingLabel: "Contact for Pricing" },
  { id: "pasta-shrimp", name: "Shrimp", pricingLabel: "Contact for Pricing" },
  { id: "pasta-oxtail", name: "Oxtail", pricingLabel: "Contact for Pricing" },
  { id: "pasta-salmon", name: "Salmon", pricingLabel: "Contact for Pricing" },
];

export const menuIntro = {
  headline: "The truck menu",
  slogan: "We Cater for All Occasions",
  subhead:
    "Choose a Jamaican plate with the sides listed below. Call (631) 452-3383 to order.",
};
