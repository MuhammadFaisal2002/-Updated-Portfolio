import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://faisal-abshar.vercel.app/",
      lastModified: "2026-12-02",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
