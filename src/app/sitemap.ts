import type { MetadataRoute } from "next";
import { siteSeo } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/menu",
    "/locations",
    "/catering",
    "/about",
    "/gallery",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${siteSeo.siteUrl}${route}`,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
