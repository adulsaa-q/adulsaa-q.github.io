import type { MetadataRoute } from "next";

import { notes } from "@/content/notes";
import { projects } from "@/content/projects";
import { canonicalUrl } from "@/lib/site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/work",
    ...projects.map(({ slug }) => `/work/${slug}`),
    "/notes",
    ...notes.map(({ slug }) => `/notes/${slug}`),
    "/method",
    "/lab",
    "/lab/signal-desk",
    "/services",
    "/archive",
    "/about",
    "/contact",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({ url: canonicalUrl(route), lastModified }));
}
