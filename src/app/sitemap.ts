import type { MetadataRoute } from "next";

const BASE_URL = "https://mil.narxoz.kz";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/about/history", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/about/facilities", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/teachers", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/news", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/activities/political", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/activities/science", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/documents", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/documents/anti-corruption", changeFrequency: "monthly" as const, priority: 0.5 },
    { path: "/documents/uniform", changeFrequency: "monthly" as const, priority: 0.5 },
    { path: "/gallery", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/admissions", changeFrequency: "monthly" as const, priority: 0.9 },
    { path: "/contacts", changeFrequency: "monthly" as const, priority: 0.7 },
  ];

  return pages.map(({ path, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
