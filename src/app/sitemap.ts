import type { MetadataRoute } from "next";
import { routes } from "@/lib/data";

const pages = [
  "",
  "/rutas",
  "/destinos",
  "/experiencia",
  "/informacion",
  "/preguntas",
  "/contacto",
  "/privacidad",
  "/terminos",
  "/cookies",
  "/creditos",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL?.replace(/\/$/, "") ?? "";
  const now = "2026-12-20";

  return [
    ...pages.map((path) => ({
      url: `${base}${path || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...routes.map((route) => ({
      url: `${base}/rutas/${route.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
