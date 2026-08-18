import type { MetadataRoute } from "next";
import { isConfiguredValue, siteConfig } from "@/config/site";

export const dynamic = "force-static";

const siteUrl = isConfiguredValue(siteConfig.siteUrl) ? siteConfig.siteUrl.replace(/\/$/, "") : null;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
