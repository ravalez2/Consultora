import fs from "node:fs";
import path from "node:path";

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  modified: string;
  image: string | null;
  imageAlt: string;
  // Tema del blog al que pertenece el artículo (ver `temas`).
  tema: TemaId;
  // ID del video de YouTube asociado (ver src/lib/videos.ts).
  video?: string;
  html: string;
};

export type TemaId = "geo" | "fundamentos" | "estrategia";

// Los tres temas (hubs) del blog. Cada artículo pertenece a uno.
export const temas: { id: TemaId; nombre: string; intro: string }[] = [
  {
    id: "geo",
    nombre: "GEO y búsqueda con IA",
    intro:
      "Cómo aparecer y ser citado en los AI Overviews, AI Mode, ChatGPT y otros motores de IA, qué cambia en la forma de medir el SEO y qué se mantiene igual. Es el tema que más investigo y experimento.",
  },
  {
    id: "fundamentos",
    nombre: "Fundamentos de SEO",
    intro:
      "Las bases que sostienen todo lo demás: qué es el posicionamiento, cómo indexa Google, cómo investigar palabras clave y cómo organizar tus contenidos por temas. Si estás partiendo en SEO, empieza por aquí.",
  },
  {
    id: "estrategia",
    nombre: "Estrategia y medición",
    intro:
      "Cómo encaja el SEO en el marketing digital, cuánto cuesta, cómo se combina con SEM y qué indicadores mirar para saber si está funcionando.",
  },
];

type Raw = Omit<Post, "seoTitle"> & { seoTitle: string | null };

const DIR = path.join(process.cwd(), "content", "posts");
const FIRMA = /<p>Rafael Vásquez González: Consultor SEO y GEO en Chile\.[^<]*<\/p>/g;

// Limpia restos de WordPress: encabezados y párrafos vacíos, y la firma (va en la caja de autor).
function limpiar(html: string) {
  return html
    .replace(FIRMA, "")
    .replace(/<(h[1-6]|p)>\s*(<br>)?\s*<\/\1>/g, "")
    .replace(/<p><br>/g, "<p>")
    .replace(/<tr>(<td><\/td>)+<\/tr>/g, "")
    .trim();
}

let cache: Post[] | null = null;

export function getPosts(): Post[] {
  if (cache) return cache;
  const raws: Raw[] = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Raw[]);

  cache = raws
    .map((r) => ({
      ...r,
      seoTitle: (r.seoTitle ?? r.title).split(" - Consultor SEO y GEO")[0].trim(),
      html: limpiar(r.html),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
  return cache;
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function formatearFecha(iso: string) {
  return new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}
