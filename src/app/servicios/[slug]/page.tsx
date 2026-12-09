import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServicio, servicios } from "@/lib/servicios";
import { persona, site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Faq } from "@/components/Faq";
import { Cierre } from "@/components/Cierre";

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicio(slug);
  if (!s) return {};
  return {
    title: s.seoTitle,
    description: s.resumen,
    alternates: { canonical: `/servicios/${s.slug}/` },
    openGraph: { title: `${s.seoTitle} | ${site.name}`, description: s.resumen, url: `/servicios/${s.slug}/` },
  };
}

export default async function ServicioPage({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const s = getServicio(slug);
  if (!s) notFound();

  const indice = servicios.findIndex((x) => x.slug === s.slug);
  const siguiente = servicios[indice + 1];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: s.nombre,
              serviceType: s.seoTitle,
              description: s.descripcion,
              url: `${site.url}/servicios/${s.slug}/`,
              areaServed: { "@type": "Country", name: "Chile" },
              availableLanguage: "es",
              provider: { "@id": `${site.url}/#organizacion` },
              brand: { "@id": `${site.url}/#organizacion` },
              ...(s.slug === "auditoria-seo-geo" || s.slug === "diagnostico" ? { serviceOutput: s.entregables.join("; ") } : {}),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: "Servicios", item: `${site.url}/servicios/` },
                { "@type": "ListItem", position: 3, name: s.nombre },
              ],
            },
          ],
        }}
      />

      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 md:pt-16">
        <nav aria-label="Ruta" className="text-[15px] text-gris">
          <Link href="/servicios" className="hover:text-tinta">
            Servicios
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span>
            Etapa {indice + 1} de {servicios.length}
          </span>
        </nav>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          {s.nombre}
        </h1>
        <p className="mt-5 max-w-[60ch] text-xl leading-relaxed text-gris">{s.resumen}</p>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">En qué consiste</h2>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">{s.descripcion}</p>
            {s.bloque && (
              <>
                <h2 className="mt-12 text-2xl font-semibold tracking-tight">{s.bloque.titulo}</h2>
                <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 text-lg leading-relaxed marker:text-gris">
                  {s.bloque.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </>
            )}
            <h2 className="mt-12 text-2xl font-semibold tracking-tight">Para quién es</h2>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">{s.paraQuien}</p>

            <h2 className="mt-12 text-2xl font-semibold tracking-tight">Cómo lo hago</h2>
            <ol className="mt-6 max-w-[62ch] space-y-6">
              {s.pasos.map((paso, i) => (
                <li key={paso.titulo} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-tinta text-sm font-semibold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{paso.titulo}</h3>
                    <p className="mt-1 leading-relaxed text-gris">{paso.texto}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 text-2xl font-semibold tracking-tight">Mi criterio</h2>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">{s.criterio}</p>

            <h2 className="mt-12 text-2xl font-semibold tracking-tight">Quién lo hace</h2>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">
              Lo hace personalmente{" "}
              <Link href="/nosotros/" className="font-medium text-cobalto underline underline-offset-4">
                {persona.nombre}
              </Link>
              , consultor SEO y GEO con más de 15 años en marketing digital, SEO y growth en la
              banca chilena, y docente del módulo de SEO del Diplomado de Marketing Digital de la
              FEN, Universidad de Chile.{" "}
              {s.slug === "produccion-de-contenidos-geo"
                ? "Es comunicador audiovisual, licenciado en comunicación social y magíster de la PUC en Procesamiento y Gestión de la Información. Aparte de dedicarse al marketing digital y al SEO, tiene experiencia como realizador audiovisual: ha creado videos y contenidos, fue director del cortometraje de ficción Crecer (2009) y es fotógrafo con especialización en estudio y retrato."
                : "Es magíster en Procesamiento y Gestión de la Información de la PUC, con formación en analítica digital y experiencia de usuario."}
            </p>
          </div>
          <aside className="self-start rounded-xl border border-linea bg-blanco p-7">
            <h2 className="text-lg font-semibold">Qué recibes</h2>
            <ul className="mt-5 space-y-3.5">
              {s.entregables.map((e) => (
                <li key={e} className="flex gap-3 leading-snug">
                  <svg
                    className="mt-1 size-4 shrink-0 text-cobalto"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  {e}
                </li>
              ))}
            </ul>
            <Link
              href="/contacto/#formulario"
              className="mt-8 block rounded-md bg-cobalto px-5 py-3 text-center font-semibold text-blanco transition-colors hover:bg-cobalto-oscuro"
            >
              Conversemos
            </Link>
          </aside>
        </div>

        {siguiente && (
          <Link
            href={`/servicios/${siguiente.slug}`}
            className="mt-16 flex flex-col gap-1 border-t border-linea pt-6 hover:text-cobalto"
          >
            <span className="text-[15px] text-gris">Siguiente etapa</span>
            <span className="text-xl font-semibold">{siguiente.nombre}</span>
          </Link>
        )}
      </section>

      <Faq items={s.preguntas} titulo={s.preguntas.length > 1 ? "Preguntas frecuentes" : "Pregunta frecuente"} />
      <Cierre />
    </>
  );
}
