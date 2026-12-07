import Link from "next/link";
import { canales } from "@/lib/site";
import { IconoBlog, IconoCanal } from "@/components/IconoCanal";

// Canales de contenido: el texto explica para qué existen, no solo dónde están.
export function Canales() {
  return (
    <section aria-labelledby="canales" className="border-y border-linea bg-blanco">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 id="canales" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            El contenido de Rafael Vásquez González
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-gris">
            Rafael Vásquez González crea contenido para compartir buenas prácticas de SEO y GEO y
            ayudar a más personas y marcas a posicionarse en Google y en las respuestas de la IA.
            Cuenta qué funciona, qué cambió y cómo aplicarlo, en el formato que prefieras.
          </p>
        </div>
        <ul className="divide-y divide-linea border-y border-linea">
          {canales.map((c) => (
            <li key={c.url}>
              <a
                href={c.url}
                target="_blank"
                rel="me noopener noreferrer"
                className="group grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6"
              >
                <span className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-linea text-tinta group-hover:border-cobalto group-hover:text-cobalto">
                    <IconoCanal plataforma={c.plataforma} className="size-[18px]" />
                  </span>
                  <span>
                    <span className="block font-semibold group-hover:text-cobalto">{c.nombre}</span>
                    <span className="block text-[15px] text-gris">
                      {c.plataforma === "Spotify" ? "en Spotify" : c.usuario}
                    </span>
                  </span>
                </span>
                <span className="leading-relaxed text-gris">
                  {c.texto}{" "}
                  <span className="whitespace-nowrap font-medium text-cobalto group-hover:underline">
                    Ir a {c.plataforma}
                  </span>
                </span>
              </a>
            </li>
          ))}
          <li>
            <Link href="/blog/" className="group grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <span className="flex items-start gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-linea text-tinta group-hover:border-cobalto group-hover:text-cobalto">
                  <IconoBlog className="size-[18px]" />
                </span>
                <span>
                  <span className="block font-semibold group-hover:text-cobalto">Blog</span>
                  <span className="block text-[15px] text-gris">en este sitio</span>
                </span>
              </span>
              <span className="leading-relaxed text-gris">
                Artículos en profundidad sobre SEO, GEO y AEO.{" "}
                <span className="whitespace-nowrap font-medium text-cobalto group-hover:underline">
                  Leer el blog
                </span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
