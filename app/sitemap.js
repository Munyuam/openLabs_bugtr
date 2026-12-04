import { DOCS } from "@/lib/docs";
import { getSiteUrl } from "@/lib/site-url";

const STATIC_ROUTES = [
  { path: "/", priority: 1 },
  { path: "/features", priority: 0.9 },
  { path: "/how-it-works", priority: 0.9 },
  { path: "/download", priority: 0.9 },
  { path: "/docs", priority: 0.8 },
  { path: "/about", priority: 0.7 },
];

export default function sitemap() {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.path === "/" ? "weekly" : "monthly",
    priority: route.priority,
  }));

  const docEntries = DOCS.map((doc) => ({
    url: `${siteUrl}/docs/${doc.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...docEntries];
}
