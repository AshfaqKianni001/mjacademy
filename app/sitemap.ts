import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { COURSES } from "@/data/courses";
import { TEST_TOPICS } from "@/data/testSeries";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/join-army",
    "/join-navy",
    "/join-paf",
    "/issb",
    "/cadet-colleges",
    "/latest-jobs",
    "/pdf-notes",
    "/tools",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const courseRoutes = COURSES.flatMap((c) => [
    {
      url: `${baseUrl}/${c.force}/${c.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
    {
      url: `${baseUrl}/${c.force}/${c.slug}/job-details`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    },
    {
      url: `${baseUrl}/${c.force}/${c.slug}/test-series`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    },
  ]);

  const practiceRoutes = TEST_TOPICS.map((t) => ({
    url: `${baseUrl}/practice/${t.category}/${t.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...courseRoutes, ...practiceRoutes];
}

