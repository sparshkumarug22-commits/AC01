import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "https://lovekushproductions.com";
  const routes = [
    { url: base, priority: 1 },
    { url: `${base}/portfolio`, priority: 0.9 },
    { url: `${base}/services`, priority: 0.8 },
    { url: `${base}/about`, priority: 0.8 },
    { url: `${base}/pricing`, priority: 0.8 },
    { url: `${base}/contact`, priority: 0.7 },
  ];
  return routes.map((r) => ({
    ...r,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
  }));
}
