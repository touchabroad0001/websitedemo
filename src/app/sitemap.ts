import type { MetadataRoute } from "next";
import { SITE_DATA } from "@/data/siteData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/student-success",
    "/resources",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const courseRoutes = SITE_DATA.courses.map((c) => ({
    url: `${siteUrl}/courses/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const articleRoutes = SITE_DATA.articles.map((a) => ({
    url: `${siteUrl}/resources/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...courseRoutes,
    ...articleRoutes,
  ];
}
