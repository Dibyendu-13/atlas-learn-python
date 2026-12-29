import type { MetadataRoute } from "next";
import { pages } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.URL ?? "http://localhost:4173";
  return ["", "course/", "playground/", ...pages.map((page) => `learn/${page}/`)].map((path) => ({
    url: `${site}/${path}`,
  }));
}
