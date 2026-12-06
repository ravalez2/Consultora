import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { servicios } from "@/lib/servicios";
import { getPosts } from "@/lib/blog";

// Fecha del último cambio de contenido real de las páginas fijas y de servicios.
// Actualízala solo cuando cambie el contenido (no por cambios de diseño).
const ACTUALIZADO = "2026-12-06";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = ["/", "/consultoria-en-seo/", "/servicios/", "/blog/", "/nosotros/", "/contacto/"];
  const ultimoPost = getPosts().reduce((max, p) => (p.date > max ? p.date : max), "");
  return [
    ...rutas.map((r) => ({
      url: `${site.url}${r}`,
      lastModified: r === "/blog/" ? ultimoPost : ACTUALIZADO,
      priority: r === "/" ? 1 : 0.8,
    })),
    ...servicios.map((s) => ({ url: `${site.url}/servicios/${s.slug}/`, lastModified: ACTUALIZADO, priority: 0.7 })),
    ...getPosts().map((p) => ({
      url: `${site.url}/${p.slug}/`,
      lastModified: p.modified,
      priority: 0.6,
    })),
  ];
}
