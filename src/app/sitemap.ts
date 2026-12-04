import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { servicios } from "@/lib/servicios";
import { getPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ["/", "/servicios/", "/blog/", "/nosotros/", "/contacto/"];
  return [
    ...rutas.map((r) => ({ url: `${site.url}${r}`, priority: r === "/" ? 1 : 0.8 })),
    ...servicios.map((s) => ({ url: `${site.url}/servicios/${s.slug}/`, priority: 0.7 })),
    ...getPosts().map((p) => ({
      url: `${site.url}/${p.slug}/`,
      lastModified: p.modified,
      priority: 0.6,
    })),
  ];
}
