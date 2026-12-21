import type { MetadataRoute } from "next";
import { getBriefs } from "@/lib/data";

const BASE_URL = "https://research.webarastudio.com";
const categories = ["tech", "crypto", "agribusiness", "energy", "stocks", "governance", "trade"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/archive", "/calendar", "/newsletter", "/about", "/digital-ghana"];
  const staticEntries: MetadataRoute.Sitemap = [
    ...staticRoutes.map((route) => ({
      url: `${BASE_URL}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.6,
    })),
    ...categories.map((category) => ({
      url: `${BASE_URL}/category/${category}`,
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
  ];

  const briefs = await getBriefs();
  const briefEntries = briefs.map((brief) => ({
    url: `${BASE_URL}/briefs/${brief.date}-${brief.category}`,
    lastModified: new Date(`${brief.date}T00:00:00.000Z`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...briefEntries];
}
