import { getSiteUrl } from "@/lib/site-url";

const STATIC_ROUTES = [
  { path: "/", priority: 1 },
  { path: "/features", priority: 0.9 },
  { path: "/how-it-works", priority: 0.9 },
  { path: "/download", priority: 0.9 },
];

export default function sitemap() {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.path === "/" ? "weekly" : "monthly",
    priority: route.priority,
  }));
}
