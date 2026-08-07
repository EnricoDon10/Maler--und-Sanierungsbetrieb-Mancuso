import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

const fallbackUrl = "https://example.com";
const siteUrl = siteConfig.siteUrl.startsWith("{{") ? fallbackUrl : siteConfig.siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "impressum/", "datenschutz/"];

  return routes.map((route) => ({
    url: `${siteUrl}/${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.4,
  }));
}
