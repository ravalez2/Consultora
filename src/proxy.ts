import { NextResponse, type NextRequest } from "next/server";
import { getPosts } from "@/lib/blog";
import { servicios } from "@/lib/servicios";

// Devuelve un 404 real (no un 200 con "noindex") para URLs de artículos o servicios que no existen.
const fijas = new Set(["", "blog", "servicios", "nosotros", "contacto", "consultoria-en-seo"]);
const posts = new Set(getPosts().map((p) => p.slug));
const servs = new Set(servicios.map((s) => s.slug));

const DOMINIO = "pongaleseo.cl";

export function proxy(req: NextRequest) {
  // Una sola versión del dominio: www.pongaleseo.cl → pongaleseo.cl (301).
  const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(":")[0];
  if (host === `www.${DOMINIO}`) {
    return NextResponse.redirect(`https://${DOMINIO}${req.nextUrl.pathname}${req.nextUrl.search}`, 301);
  }

  const partes = req.nextUrl.pathname.split("/").filter(Boolean);
  const [a, b] = partes;

  const existe =
    partes.length === 0 ||
    (partes.length === 1 && (fijas.has(a) || posts.has(a))) ||
    (partes.length === 2 && a === "servicios" && servs.has(b));

  if (existe) return NextResponse.next();
  return new NextResponse(HTML_404, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

// Página 404 autocontenida (el proxy no puede renderizar páginas de la app).
const HTML_404 = `<!doctype html><html lang="es-CL"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Página no encontrada | Póngale SEO</title>
<style>body{margin:0;font-family:system-ui,sans-serif;background:#f4f5f3;color:#17212e}
main{max-width:40rem;margin:0 auto;padding:6rem 1.5rem}h1{font-size:2.2rem;letter-spacing:-.02em;margin:0}
p{color:#586271;font-size:1.1rem;line-height:1.6}a{color:#2443c4;font-weight:600}</style></head>
<body><main><h1>Esta página no existe</h1>
<p>Puede que el enlace esté mal escrito o que la página se haya movido.</p>
<p><a href="/">Ir al inicio</a> o <a href="/blog/">ver el blog</a>.</p></main></body></html>`;

export const config = {
  // Solo rutas de páginas: excluye archivos (con punto), assets de Next y la imagen OG.
  matcher: ["/((?!_next/|opengraph-image|blog/img/|.*\\..*).*)"],
};
