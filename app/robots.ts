import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // The secured application surface is a demo; keep it out of indexes.
        disallow: ["/app/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
