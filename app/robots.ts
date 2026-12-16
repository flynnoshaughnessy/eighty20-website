import type { MetadataRoute } from "next";
import { evx } from "@/config/evx";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: evx.productionUrl ? `${evx.productionUrl}/sitemap.xml` : undefined,
  };
}
