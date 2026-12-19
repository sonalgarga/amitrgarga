import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/ai", "/experience", "/career", "/contact"];

  return pages.map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date("2026-12-19"),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
