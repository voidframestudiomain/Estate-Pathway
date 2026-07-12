import type { MetadataRoute } from "next";
import { getProperties, getAgents } from "@/lib/realestate/data";
import { siteConfig } from "@/lib/realestate/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, agents] = await Promise.all([getProperties(), getAgents()]);

  return [
    { url: siteConfig.url, changeFrequency: "daily", priority: 1 },
    { url: `${siteConfig.url}/properties`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteConfig.url}/agents`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${siteConfig.url}/about`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${siteConfig.url}/contact`, changeFrequency: "monthly", priority: 0.3 },
    ...properties.map((p) => ({
      url: `${siteConfig.url}/property/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...agents.map((a) => ({
      url: `${siteConfig.url}/agent/${a.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];
}
