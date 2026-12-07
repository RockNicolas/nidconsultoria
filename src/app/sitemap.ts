import type { MetadataRoute } from "next";
import { SERVICOS } from "@/data/servicos";
import { SITE_URL } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...SERVICOS.map(({ slug }) => ({ url: `${SITE_URL}/servicos/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
