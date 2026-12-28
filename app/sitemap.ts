import type { MetadataRoute } from "next";
import { PAYMENT_ROUTE, SITE_BASE_URL, SOCIAL_ROUTE } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_BASE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_BASE_URL}${PAYMENT_ROUTE}`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_BASE_URL}${SOCIAL_ROUTE}`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
