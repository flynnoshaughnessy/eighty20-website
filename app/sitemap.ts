import type { MetadataRoute } from "next";
import { evx } from "@/config/evx";

/** Empty until the production URL is confirmed in config/evx.ts. */
export default function sitemap(): MetadataRoute.Sitemap {
  return evx.productionUrl ? [{ url: `${evx.productionUrl}/`, changeFrequency: "monthly", priority: 1 }] : [];
}
