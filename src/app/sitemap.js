import { bikeData } from "@/lib/data/bikes";
import { blogsData } from "@/data/blogs";

function parseSafeDate(value, fallback) {
  if (!value) return fallback;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? fallback : d;
}

export default async function sitemap() {
  const baseUrl = "https://tagsbikez.com";
  const defaultLastMod = new Date("2026-12-02T00:00:00Z");

  const staticRoutes = [
    { path: "", lastModified: new Date("2026-12-02T00:00:00Z"), changeFrequency: "weekly", priority: 1 },
    { path: "/about", lastModified: new Date("2026-12-02T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/blogs", lastModified: new Date("2026-12-02T00:00:00Z"), changeFrequency: "weekly", priority: 0.8 },
    { path: "/career", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", lastModified: new Date("2026-12-02T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/gallery", lastModified: new Date("2026-11-13T00:00:00Z"), changeFrequency: "weekly", priority: 0.7 },
    { path: "/models", lastModified: new Date("2026-12-02T00:00:00Z"), changeFrequency: "weekly", priority: 0.9 },
    { path: "/testride", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy", lastModified: new Date("2026-10-01T00:00:00Z"), changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", lastModified: new Date("2026-10-01T00:00:00Z"), changeFrequency: "yearly", priority: 0.3 },
    { path: "/royal-enfield-showroom-chalakudy", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/royal-enfield-showroom-irinjalakuda", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/royal-enfield-showroom-kodakara", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/royal-enfield-showroom-kunnamkulam", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/royal-enfield-showroom-patturaikkal", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/royal-enfield-showroom-thriprayar", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
    { path: "/royal-enfield-showroom-vadakkencherry", lastModified: new Date("2026-11-10T00:00:00Z"), changeFrequency: "monthly", priority: 0.8 },
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path || "/"}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  let apiBikes = [];
  try {
    const envUrl = (process.env.NEXT_PUBLIC_API_URL || 'https://api.tagsbikez.com').trim().replace(/\/+$/, '');
    const apiBase = envUrl.endsWith('/api') ? envUrl : `${envUrl}/api`;
    const res = await fetch(`${apiBase}/motorcycles/`, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'TagsBikez-Web/1.0',
      },
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const data = await res.json();
      apiBikes = Array.isArray(data.results) ? data.results : (Array.isArray(data) ? data : []);
    }
  } catch (error) {
    // API not reachable, fallback to static bikeData
  }

  // Build a combined map so API coming_soon status takes priority over static fallback
  const bikeStatusMap = new Map();
  const bikeDateMap = new Map();
  (bikeData || []).forEach((b) => {
    if (b?.slug) {
      bikeStatusMap.set(b.slug, Boolean(b.comingSoon ?? b.coming_soon));
    }
  });
  (apiBikes || []).forEach((b) => {
    if (b?.slug) {
      bikeStatusMap.set(b.slug, Boolean(b.coming_soon ?? b.comingSoon));
      if (b.updated_at || b.created_at) {
        bikeDateMap.set(b.slug, parseSafeDate(b.updated_at || b.created_at, defaultLastMod));
      }
    }
  });

  const allBikeSlugs = Array.from(bikeStatusMap.entries())
    .filter(([, isComingSoon]) => !isComingSoon)
    .map(([slug]) => slug);

  const modelEntries = allBikeSlugs.map((slug) => ({
    url: `${baseUrl}/models/${slug}`,
    lastModified: bikeDateMap.get(slug) || defaultLastMod,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  let blogs = [];
  try {
    const envUrl = (process.env.NEXT_PUBLIC_API_URL || 'https://api.tagsbikez.com').trim().replace(/\/+$/, '');
    const apiBase = envUrl.endsWith('/api') ? envUrl : `${envUrl}/api`;
    const res = await fetch(`${apiBase}/blog/`, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'TagsBikez-Web/1.0',
      },
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const data = await res.json();
      blogs = data.results || [];
    }
  } catch (error) {
    console.error("Error fetching blogs for sitemap:", error);
  }

  if (!blogs || blogs.length === 0) {
    blogs = blogsData || [];
  }

  const blogEntries = (blogs || [])
    .filter((post) => Boolean(post?.slug))
    .map((post) => ({
      url: `${baseUrl}/blogs/${post.slug}`,
      lastModified: parseSafeDate(post.updated_at || post.date, defaultLastMod),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  return [...staticEntries, ...modelEntries, ...blogEntries];
}
