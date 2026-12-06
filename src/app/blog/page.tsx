import type { Metadata } from "next";
import Link from "next/link";
import { formatearFecha, getPosts, temas } from "@/lib/blog";
import { personaRef, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";

const descripcion =
  "Artículos de Rafael Vásquez González sobre SEO, GEO y AEO: cómo posicionar en Google y aparecer en las respuestas de los motores de IA.";

export const metadata: Metadata = {
  title: "Blog de SEO y GEO",
  description: descripcion,
  alternates: { canonical: "/blog/" },
  openGraph: { title: `Blog de SEO y GEO | ${site.name}`, description: descripcion, url: "/blog/" },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 md:pt-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${site.url}/blog/`,
          url: `${site.url}/blog/`,
          name: `Blog de SEO y GEO de ${site.name}`,
          description: descripcion,
          inLanguage: "es-CL",
          author: personaRef,
          publisher: { "@id": `${site.url}/#organizacion` },
        }}
      />
      <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
        Blog de SEO y GEO
      </h1>
      <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-gris">
        Lo que vamos aprendiendo sobre SEO, GEO y AEO: cómo aparecer en Google y en las respuestas
        de la IA. Escrito por{" "}
        <Link href="/nosotros/" className="font-medium text-tinta underline underline-offset-4 hover:text-cobalto">
          Rafael Vásquez González
        </Link>
        , consultor SEO y GEO en Chile. Los artículos están ordenados en tres temas:
      </p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {temas.map((t) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              className="inline-block rounded-full border border-linea bg-blanco px-4 py-2 text-[15px] font-medium hover:border-tinta"
            >
              {t.nombre}
            </a>
          </li>
        ))}
      </ul>

      {temas.map((t) => {
        const delTema = posts.filter((p) => p.tema === t.id);
        if (delTema.length === 0) return null;
        return (
          <section key={t.id} id={t.id} aria-labelledby={`h-${t.id}`} className="mt-16 scroll-mt-24">
            <h2 id={`h-${t.id}`} className="text-3xl font-semibold tracking-tight">
              {t.nombre}
            </h2>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-gris">{t.intro}</p>
            <ul className="mt-8 divide-y divide-linea border-y border-linea">
              {delTema.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="group grid gap-2 py-7 md:grid-cols-[11rem_1fr] md:gap-10"
                  >
                    <time dateTime={p.date} className="text-[15px] text-gris">
                      {formatearFecha(p.date)}
                    </time>
                    <span>
                      <span className="block text-xl font-semibold leading-snug tracking-tight group-hover:text-cobalto">
                        {p.title}
                      </span>
                      <span className="mt-2 block max-w-[70ch] leading-relaxed text-gris">
                        {p.description}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </section>
  );
}
