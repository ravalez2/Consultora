import { NextResponse, type NextRequest } from "next/server";
import { getPosts } from "@/lib/blog";
import { servicios } from "@/lib/servicios";

// Devuelve un 404 real (no un 200 con "noindex") para URLs de artículos o servicios que no existen.
const fijas = new Set(["", "blog", "servicios", "nosotros", "contacto", "no-encontrado"]);
const posts = new Set(getPosts().map((p) => p.slug));
const servs = new Set(servicios.map((s) => s.slug));

export async function proxy(req: NextRequest) {
  const partes = req.nextUrl.pathname.split("/").filter(Boolean);
  const [a, b] = partes;

  const existe =
    partes.length === 0 ||
    (partes.length === 1 && (fijas.has(a) || posts.has(a))) ||
    (partes.length === 2 && a === "servicios" && servs.has(b));

  if (existe) return NextResponse.next();
  // Sirve la página "no encontrado" con estado 404 real.
  const pagina = await fetch(new URL("/no-encontrado/", req.url));
  return new NextResponse(pagina.body, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export const config = {
  // Solo rutas de páginas: excluye archivos (con punto), assets de Next y la imagen OG.
  matcher: ["/((?!_next/|opengraph-image|blog/img/|.*\\..*).*)"],
};
