import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://tunjungbalihealer.com/", changeFrequency: "monthly", priority: 1 },
    { url: "https://tunjungbalihealer.com/register", changeFrequency: "yearly", priority: 0.6 },
  ];
}
