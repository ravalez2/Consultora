import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatearFecha, getPost, getPosts } from "@/lib/blog";
import { site } from "@/lib/site";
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
    title: { absolute: `${p.seoTitle} | ${site.name}` },
    description: p.description,
    alternates: { canonical: `/${p.slug}/` },
    openGraph: {
      type: "article",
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
              author: {
                "@type": "Person",
                name: "Rafael Vásquez González",
                url: `${site.url}/nosotros/`,
                jobTitle: "Consultor SEO y GEO",
              },
              publisher: { "@id": `${site.url}/#organizacion` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog/` },
                { "@type": "ListItem", position: 3, name: p.title },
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
            alt=""
            className="mt-10 aspect-[16/9] w-full rounded-xl border border-linea object-cover"
          />
        )}

        <div className="articulo mt-10" dangerouslySetInnerHTML={{ __html: p.html }} />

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
      </article>
      <Cierre />
    </>
  );
}
