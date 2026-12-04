import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { primaryNav, secondaryNav } from "@/lib/navigation";
import { projects } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [...primaryNav, ...secondaryNav]
    .filter((item) => !item.href.startsWith("/this-page"))
    .map((item) => ({
      url: `${SITE_URL}${item.href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: item.href === "/" ? 1 : 0.7,
    }));

  const projectRoutes = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
