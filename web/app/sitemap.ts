import type { MetadataRoute } from "next";
import { pages, sheetPages } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.URL ?? "http://localhost:4173";
  return ["", "course/", "dashboard/", "playground/", ...sheetPages.map(({ id }) => `cheat-sheets/${id.toLowerCase()}/`), ...pages.map((page) => `learn/${page}/`)].map((path) => ({
    url: `${site}/${path}`,
  }));
}
