import type { MenuCategory, MenuItem } from "@/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "handhelds",
    name: "Handhelds",
    description: "Street classics built for walking and talking.",
    sortOrder: 1,
  },
  {
    id: "bowls",
    name: "Bowls & Plates",
    description: "Bigger appetites, same curb energy.",
    sortOrder: 2,
  },
  {
    id: "sides",
    name: "Sides",
    description: "Crisp, salty, shareable.",
    sortOrder: 3,
  },
  {
    id: "drinks",
    name: "Drinks",
    description: "Cool downs and sweet finishes.",
    sortOrder: 4,
  },
];

/** All prices and copy are placeholders for client replacement. */
export const menuItems: MenuItem[] = [
  {
    id: "smoked-brisket-taco",
    name: "Smoked Brisket Taco",
    description:
      "Slow-smoked brisket, pickled onion, cilantro crema, charred tortilla.",
    price: 6.5,
    categoryId: "handhelds",
    imageSrc:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Close-up of a smoked brisket taco with fresh toppings",
    dietary: ["spicy"],
    featured: true,
  },
  {
    id: "crispy-fish-wrap",
    name: "Crispy Fish Wrap",
    description:
      "Beer-battered catch, shredded cabbage, lime aioli, soft flatbread.",
    price: 11,
    categoryId: "handhelds",
    imageSrc:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Crispy fish wrap cut in half on a serving board",
    dietary: [],
    featured: true,
  },
  {
    id: "charred-corn-elote",
    name: "Charred Corn Elote",
    description: "Fire-roasted corn, cotija, chili dust, lime.",
    price: 5.5,
    categoryId: "sides",
    imageSrc:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Charred street corn with chili and cheese",
    dietary: ["vegetarian", "gluten-free"],
    featured: true,
  },
  {
    id: "ann-smash-burger",
    name: "Ann Smash Burger",
    description:
      "Double smash patty, American cheese, pickles, secret sauce, toasted bun.",
    price: 13,
    categoryId: "handhelds",
    imageSrc:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Smash burger with melted cheese and pickles",
    dietary: [],
  },
  {
    id: "harissa-chicken-bowl",
    name: "Harissa Chicken Bowl",
    description:
      "Chargrilled chicken, herbed rice, cucumber salad, harissa yogurt.",
    price: 14,
    categoryId: "bowls",
    imageSrc:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Colorful chicken bowl with vegetables and yogurt",
    dietary: ["gluten-free", "spicy"],
    featured: true,
  },
  {
    id: "market-veggie-bowl",
    name: "Market Veggie Bowl",
    description:
      "Roasted seasonal vegetables, quinoa, tahini drizzle, toasted seeds.",
    price: 12.5,
    categoryId: "bowls",
    imageSrc:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Fresh vegetable bowl with greens and grains",
    dietary: ["vegan", "vegetarian", "dairy-free"],
    seasonal: true,
  },
  {
    id: "short-rib-plate",
    name: "Short Rib Plate",
    description:
      "Braised short rib, garlic mash, charred greens, jus. Weekend-only sample item.",
    price: 18,
    categoryId: "bowls",
    imageSrc:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Braised short rib plate with sides",
    dietary: ["gluten-free"],
    seasonal: true,
  },
  {
    id: "loaded-fries",
    name: "Loaded Street Fries",
    description: "Crispy fries, queso, jalapeño, scallion, smoked paprika.",
    price: 7,
    categoryId: "sides",
    imageSrc:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Loaded fries with cheese and jalapeños",
    dietary: ["vegetarian", "spicy"],
  },
  {
    id: "pickle-slaw",
    name: "Pickle Slaw Cup",
    description: "Crunchy cabbage, dill pickle brine, black pepper.",
    price: 4,
    categoryId: "sides",
    imageSrc:
      "https://images.unsplash.com/photo-1625944238496-37eb8ac939e8?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Cup of creamy pickle slaw",
    dietary: ["vegan", "vegetarian", "gluten-free", "dairy-free"],
  },
  {
    id: "agua-fresca",
    name: "Agua Fresca",
    description: "Rotating fruit cooler — watermelon, hibiscus, or pineapple.",
    price: 4.5,
    categoryId: "drinks",
    imageSrc:
      "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Fresh fruit agua fresca in a cup with ice",
    dietary: ["vegan", "gluten-free", "dairy-free"],
  },
  {
    id: "mexican-coke",
    name: "Mexican Coke",
    description: "Glass-bottle classic. Placeholder SKU.",
    price: 3.5,
    categoryId: "drinks",
    imageSrc:
      "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Glass bottle soft drink on ice",
    dietary: ["vegan", "gluten-free"],
  },
  {
    id: "churro-bites",
    name: "Churro Bites",
    description: "Cinnamon sugar, warm dulce dip. Sample seasonal dessert.",
    price: 6,
    categoryId: "sides",
    imageSrc:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Churro bites dusted with cinnamon sugar",
    dietary: ["vegetarian"],
    seasonal: true,
    soldOut: true,
  },
];
