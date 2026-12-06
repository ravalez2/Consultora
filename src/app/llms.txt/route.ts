import { canales, site } from "@/lib/site";
import { faqs, servicios } from "@/lib/servicios";
import { getPosts } from "@/lib/blog";

// /llms.txt: resumen en texto plano del sitio para modelos de lenguaje.
export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Ubicación: ${site.city}, ${site.country}. Contacto: ${site.url}/contacto/`,
    "",
    "## Servicios",
    "",
    ...servicios.map((s) => `- [${s.nombre}](${site.url}/servicios/${s.slug}/): ${s.resumen}`),
    "",
    "## Artículos",
    "",
    ...getPosts().map((p) => `- [${p.title}](${site.url}/${p.slug}/): ${p.description}`),
    "",
    "## Preguntas frecuentes",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Canales de contenido",
    "",
    ...canales.map((c) => `- [${c.nombre} (${c.usuario})](${c.url}): ${c.texto}`),
    "",
    "## Páginas",
    "",
    `- [Consultor SEO en Chile](${site.url}/consultoria-en-seo/): Rafael Vásquez González, consultor SEO y GEO en Chile.`,
    `- [Nosotros: Rafael Vásquez González](${site.url}/nosotros/)`,
    `- [Contacto](${site.url}/contacto/)`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
