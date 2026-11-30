import type { MenuCategory, MenuItem } from "@/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "main",
    name: "Main Menu",
    description:
      "Jamaican plates with sides included. Where two prices are shown, choose Regular or Large.",
    sortOrder: 1,
  },
];

/** Plate menu from the Caribbean Dreamz flyer (Nov 2026). */
export const menuItems: MenuItem[] = [
  {
    id: "oxtail",
    name: "Oxtail",
    description: "Rice & Peas and collard greens.",
    price: 18,
    sizes: [
      { label: "Regular", price: 18 },
      { label: "Large", price: 22 },
    ],
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Braised oxtail plate with rice",
    dietary: [],
    featured: true,
  },
  {
    id: "goat",
    name: "Goat",
    description: "Rice & Peas and steamed vegetables.",
    price: 15,
    sizes: [
      { label: "Regular", price: 15 },
      { label: "Large", price: 18 },
    ],
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Curried goat with rice and vegetables",
    dietary: [],
    featured: true,
  },
  {
    id: "jerk-chicken",
    name: "Jerk Chicken",
    description: "Rice & Peas, collard greens.",
    price: 14,
    sizes: [
      { label: "Regular", price: 14 },
      { label: "Large", price: 18 },
    ],
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Jerk chicken with rice and peas",
    dietary: ["spicy"],
    featured: true,
  },
  {
    id: "southern-fried-chicken",
    name: "Southern Fried Chicken",
    description: "Macaroni & cheese, rice & peas.",
    price: 18,
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Southern fried chicken with sides",
    dietary: [],
  },
  {
    id: "curry-chicken",
    name: "Curry Chicken",
    description: "White rice and cabbage.",
    price: 10,
    sizes: [
      { label: "Regular", price: 10 },
      { label: "Large", price: 16 },
    ],
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Curry chicken with white rice",
    dietary: ["spicy"],
  },
  {
    id: "bbq-chicken",
    name: "BBQ Chicken",
    description: "Rice & Peas, collard greens.",
    price: 18,
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=80",
    imageAlt: "BBQ chicken plate",
    dietary: [],
  },
  {
    id: "caribbean-dreamz-snapper",
    name: "Caribbean Dreamz Snapper",
    description: "Whole snapper, stewed or escovitch, white rice and cabbage.",
    price: 20,
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Whole fried snapper with rice",
    dietary: [],
    featured: true,
  },
  {
    id: "jerk-salmon",
    name: "Jerk Salmon",
    description: "Rice & Peas and cabbage.",
    price: 20,
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Jerk salmon fillet with sides",
    dietary: ["spicy"],
  },
  {
    id: "curry-shrimp",
    name: "Curry Shrimp",
    description: "White rice, garlic sautéed cabbage.",
    price: 18,
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Curry shrimp over rice",
    dietary: ["spicy"],
  },
  {
    id: "brown-stew-chicken",
    name: "Brown Stew Chicken",
    description: "Rice & Peas, cabbage.",
    price: 10,
    sizes: [
      { label: "Regular", price: 10 },
      { label: "Large", price: 15 },
    ],
    categoryId: "main",
    imageSrc:
      "https://images.unsplash.com/photo-1604908178453-96db0a1a0d2f?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Brown stew chicken with rice and peas",
    dietary: [],
  },
];
