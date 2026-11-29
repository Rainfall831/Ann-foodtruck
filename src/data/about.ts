import type { AboutContent } from "@/types";

export const aboutContent: AboutContent = {
  story: [
    "Ann's started as a weekend experiment: one skillet, one corner lot, and a stubborn belief that curb-side food could feel special.",
    "This placeholder story is ready to swap for the real origin — hometown roots, the first truck, the recipes that stuck.",
    "Today the truck rolls through the city with a short, loud menu and a habit of showing up where people already gather.",
  ],
  mission:
    "Serve honest, fire-kissed food with zero pretense — fast enough for the lunch line, memorable enough for the next stop.",
  philosophy: [
    "Short menus beat long ones. We cook what we can nail.",
    "Seasonal specials keep the line curious.",
    "Hospitality happens at the window — eye contact, heat lamps, and a thank-you that lands.",
  ],
  team: [
    {
      id: "ann",
      name: "Ann Reyes",
      role: "Founder & pit lead",
      bio: "Placeholder bio for Ann — flavor obsessive, early riser, forever tweaking the rub.",
      imageSrc:
        "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait placeholder of a chef in a kitchen",
    },
    {
      id: "marcus",
      name: "Marcus Lee",
      role: "Service lead",
      bio: "Placeholder bio — keeps the window moving and the playlist honest.",
      imageSrc:
        "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait placeholder of a hospitality team member",
    },
    {
      id: "priya",
      name: "Priya Shah",
      role: "Prep & pastry",
      bio: "Placeholder bio — pickles, sauces, and the dessert that disappears first.",
      imageSrc:
        "https://images.unsplash.com/photo-1659353220584-4cfa6d1be9c3?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Portrait placeholder of a culinary team member",
    },
  ],
  kitchenPhotos: [
    {
      id: "about-truck",
      src: "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?auto=format&fit=crop&w=1200&q=80",
      alt: "Ann's-style food truck exterior at golden hour",
      category: "truck",
      width: 1200,
      height: 800,
    },
    {
      id: "about-kitchen",
      src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
      alt: "Busy prep line inside a compact kitchen",
      category: "prep",
      width: 1200,
      height: 800,
    },
  ],
};
