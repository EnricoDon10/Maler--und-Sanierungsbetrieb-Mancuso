import type { MetadataRoute } from "next";
import { isConfiguredValue, siteConfig } from "@/config/site";

export const dynamic = "force-static";

const siteUrl = isConfiguredValue(siteConfig.siteUrl) ? siteConfig.siteUrl.replace(/\/$/, "") : null;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const routes = ["", "impressum/", "datenschutz/"];

  return routes.map((route) => ({
    url: `${siteUrl}/${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.4,
  }));
}
