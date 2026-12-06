import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatearFecha, getPost, getPosts, temas } from "@/lib/blog";
import { personaRef, site } from "@/lib/site";
import { videos } from "@/lib/videos";
import { JsonLd } from "@/components/JsonLd";
import { Cierre } from "@/components/Cierre";

// Los artículos viven en la raíz (/slug/), igual que en WordPress, para no perder posicionamiento.
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    // Con el nombre de la marca solo si el title no pasa de ~60 caracteres.
    title: { absolute: p.seoTitle.length + site.name.length + 3 <= 60 ? `${p.seoTitle} | ${site.name}` : p.seoTitle },
    description: p.description,
    alternates: { canonical: `/${p.slug}/` },
    openGraph: {
      type: "article",
      url: `/${p.slug}/`,
      title: p.seoTitle,
      description: p.description,
      publishedTime: p.date,
      modifiedTime: p.modified,
      images: p.image ? [p.image] : undefined,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const url = `${site.url}/${p.slug}/`;
  const video = p.video ? videos[p.video] : undefined;
  const tema = temas.find((t) => t.id === p.tema)!;
  const relacionados = getPosts().filter((x) => x.tema === p.tema && x.slug !== p.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: p.title,
              description: p.description,
              datePublished: p.date,
              dateModified: p.modified,
              image: p.image ? `${site.url}${p.image}` : undefined,
              mainEntityOfPage: url,
              inLanguage: "es-CL",
              articleSection: tema.nombre,
              author: personaRef,
              publisher: { "@id": `${site.url}/#organizacion` },
              ...(video ? { video: { "@id": `${url}#video` } } : {}),
            },
            ...(video
              ? [
                  {
                    "@type": "VideoObject",
                    "@id": `${url}#video`,
                    name: video.titulo,
                    description: video.descripcion,
                    thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
                    uploadDate: video.publicado,
                    duration: `PT${Math.floor(video.segundos / 60)}M${video.segundos % 60}S`,
                    embedUrl: `https://www.youtube.com/embed/${video.id}`,
                    contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
                    inLanguage: "es",
                    author: personaRef,
                  },
                ]
              : []),
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog/` },
                { "@type": "ListItem", position: 3, name: tema.nombre, item: `${site.url}/blog/#${tema.id}` },
                { "@type": "ListItem", position: 4, name: p.title },
              ],
            },
          ],
        }}
      />

      <article className="mx-auto max-w-3xl px-5 pb-20 pt-12 sm:px-8 md:pt-16">
        <nav aria-label="Ruta" className="text-[15px] text-gris">
          <Link href="/blog/" className="hover:text-tinta">
            Blog
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <Link href={`/blog/#${tema.id}`} className="hover:text-tinta">
            {tema.nombre}
          </Link>
        </nav>
        <h1 className="mt-5 text-[2.2rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-5xl">
          {p.title}
        </h1>
        <p className="mt-5 text-[15px] text-gris">
          Por{" "}
          <Link href="/nosotros/" rel="author" className="font-medium text-tinta underline underline-offset-4 hover:text-cobalto">
            Rafael Vásquez González
          </Link>
          . Publicado el{" "}
          <time dateTime={p.date}>{formatearFecha(p.date)}</time>
          {p.modified.slice(0, 10) !== p.date.slice(0, 10) && (
            <>
              , actualizado el <time dateTime={p.modified}>{formatearFecha(p.modified)}</time>
            </>
          )}
          .
        </p>

        {p.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image}
            alt={p.imageAlt}
            className="mt-10 aspect-[16/9] w-full rounded-xl border border-linea object-cover"
          />
        )}

        <div className="articulo mt-10" dangerouslySetInnerHTML={{ __html: p.html }} />

        {video && (
          <section aria-labelledby="video" className="mt-14">
            <h2 id="video" className="text-2xl font-semibold tracking-tight">
              Mira el video
            </h2>
            <p className="mt-2 text-gris">{video.titulo}</p>
            <div
              className={`mt-5 overflow-hidden rounded-xl border border-linea bg-tinta ${
                video.short ? "mx-auto aspect-[9/16] max-w-[22rem]" : "aspect-video w-full"
              }`}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={video.titulo}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="size-full"
              />
            </div>
          </section>
        )}

        <aside className="mt-16 rounded-xl border border-linea bg-blanco p-6 sm:p-7">
          <p className="font-semibold">Rafael Vásquez González</p>
          <p className="mt-2 leading-relaxed text-gris">
            Consultor SEO y GEO en Chile. Profesor de SEO en el Diplomado de Marketing Digital de la
            FEN, Universidad de Chile. Creador del podcast Póngale SEO.
          </p>
          <Link href="/nosotros/" className="mt-4 inline-block font-medium text-cobalto underline underline-offset-4">
            Conoce más
          </Link>
        </aside>

        {relacionados.length > 0 && (
          <nav aria-labelledby="relacionados" className="mt-14 border-t border-linea pt-10">
            <h2 id="relacionados" className="text-2xl font-semibold tracking-tight">
              Más artículos de {tema.nombre}
            </h2>
            <ul className="mt-5 space-y-3">
              {relacionados.slice(0, 5).map((r) => (
                <li key={r.slug}>
                  <Link href={`/${r.slug}/`} className="font-medium underline decoration-linea underline-offset-4 hover:text-cobalto">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`/blog/#${tema.id}`} className="mt-6 inline-block font-medium text-cobalto underline underline-offset-4">
              Ver todos los artículos de {tema.nombre}
            </Link>
          </nav>
        )}
      </article>
      <Cierre />
    </>
  );
}
