import Link from "next/link";
import { canales, nav, site } from "@/lib/site";
import { IconoCanal } from "@/components/IconoCanal";
import { servicios } from "@/lib/servicios";
import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-linea">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-[1.4fr_1fr_1fr_1fr] sm:px-8">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-[15px] leading-relaxed text-gris">{site.tagline}.</p>
          <p className="mt-4 text-[15px] text-gris">
            {site.city}, {site.country}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Servicios</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-gris">
            <li>
              <Link href="/consultoria-en-seo/" className="hover:text-tinta">
                Consultor SEO en Chile
              </Link>
            </li>
            {servicios.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}/`} className="hover:text-tinta">
                  {s.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">La consultora</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-gris">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-tinta">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Contenido</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-gris">
            {canales.map((c) => (
              <li key={c.url}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-tinta"
                >
                  <IconoCanal plataforma={c.plataforma} className="size-4 shrink-0" />
                  {c.plataforma === "Spotify" ? "Podcast en Spotify" : `${c.plataforma} ${c.usuario}`}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-linea">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-gris sm:px-8">
          © {site.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
