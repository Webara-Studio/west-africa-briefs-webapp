import type { MetadataRoute } from "next";
import { getBriefs } from "@/lib/data";

const BASE_URL = "https://research.webarastudio.com";
const STATIC_ROUTES = ["", "/about", "/archive", "/calendar", "/newsletter"];
const CATEGORIES = [
  "tech",
  "crypto",
  "agribusiness",
  "energy",
  "stocks",
  "governance",
  "trade",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const briefs = await getBriefs();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "" ? "daily" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${BASE_URL}/category/${category}`,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const briefEntries: MetadataRoute.Sitemap = briefs.map((brief) => ({
    url: `${BASE_URL}/briefs/${brief.date}-${brief.category}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...categoryEntries, ...briefEntries];
}
