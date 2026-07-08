import type { MetadataRoute } from "next";
import { blogContent } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://nulfinity-eight.vercel.app";
  const now = new Date();

  const routes = [
    { path: "", priority: 1, changeFreq: "daily" as const },
    { path: "/about", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/careers", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/blog", priority: 0.8, changeFreq: "weekly" as const },
    { path: "/privacy", priority: 0.3, changeFreq: "yearly" as const },
    { path: "/case-studies", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/what-is-intelligent-document-processing", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/invoice-processing-automation", priority: 0.8, changeFreq: "weekly" as const },
    { path: "/ai-document-processing", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/automated-document-processing", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/business-document-automation", priority: 0.7, changeFreq: "monthly" as const },
  ];

  const staticUrls = routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFreq,
    priority: route.priority,
  }));

  const blogUrls = Object.keys(blogContent).map((slug) => ({
    url: `${base}/blog/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticUrls, ...blogUrls];
}
