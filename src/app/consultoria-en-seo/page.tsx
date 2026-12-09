import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Faq } from "@/components/Faq";
import { Cierre } from "@/components/Cierre";
import { persona, personaRef, site } from "@/lib/site";
import { servicios } from "@/lib/servicios";

// Página del posicionamiento "Consultor SEO" (antes era una URL del WordPress que redirigía a /servicios/).
const titulo = "Consultor SEO en Chile: consultoría SEO y GEO";
const descripcion =
  "Rafael Vásquez González, consultor SEO y GEO en Chile: auditorías, estrategia y medición para que tu marca posicione en Google y aparezca en las respuestas de la IA.";

export const metadata: Metadata = {
  title: titulo,
  description: descripcion,
  alternates: { canonical: "/consultoria-en-seo/" },
  openGraph: { title: `${titulo} | ${site.name}`, description: descripcion, url: "/consultoria-en-seo/" },
};

const tareas = [
  "Diagnostica cómo aparece tu marca hoy en Google y en las respuestas de ChatGPT, Gemini, Perplexity y los AI Overviews.",
  "Audita tu sitio: rastreo, indexación, velocidad, arquitectura, contenidos y datos estructurados.",
  "Define qué búsquedas y preguntas atacar, con qué página y en qué orden.",
  "Ordena el trabajo de tu equipo en un plan con responsables, plazos e indicadores.",
  "Mide el avance separando Google, YouTube y las respuestas de IA, porque son métricas distintas.",
];

const comparacion = [
  { aspecto: "Quién trabaja tu cuenta", consultor: "La misma persona que vende el proyecto", agencia: "Un equipo, a veces rotativo" },
  { aspecto: "Fuerte", consultor: "Criterio, estrategia y priorización", agencia: "Volumen de ejecución" },
  { aspecto: "Conviene cuando", consultor: "Tienes equipo para ejecutar o necesitas ordenar el trabajo", agencia: "Necesitas que otro produzca mucho contenido o enlaces" },
  { aspecto: "Costo", consultor: "Según alcance, sin estructura fija detrás", agencia: "Fee mensual que incluye la estructura del equipo" },
];

const preguntas = [
  {
    q: "¿Qué hace un consultor SEO?",
    a: "Un consultor SEO analiza cómo aparece una marca en los buscadores, detecta qué le impide posicionar y define qué hacer primero para ganar visibilidad. Hoy ese trabajo incluye también las respuestas de la IA, como los AI Overviews de Google o ChatGPT.",
  },
  {
    q: "¿Cuánto cobra un consultor SEO en Chile?",
    a: "Depende del alcance: no cuesta lo mismo un diagnóstico de una pyme que la auditoría de un ecommerce con miles de páginas. Cotizo después de una primera conversación, y recomiendo partir por la auditoría SEO/GEO.",
  },
  {
    q: "¿Conviene más un consultor SEO o una agencia?",
    a: "Un consultor conviene cuando necesitas criterio y una estrategia clara, y tienes un equipo que pueda ejecutar. Una agencia conviene cuando necesitas que otro produzca mucho volumen. También se pueden combinar: el consultor define y mide, y la agencia o tu equipo ejecutan.",
  },
  {
    q: "¿Un consultor SEO también trabaja GEO y AI Overviews?",
    a: "En Póngale SEO, sí. Las funciones de IA de Google se apoyan en los mismos sistemas de rastreo e indexación de la búsqueda, así que el GEO se construye sobre un buen SEO: primero que te encuentren, después que te citen.",
  },
  {
    q: "¿Tienes experiencia en el sector financiero?",
    a: "Sí. Rafael Vásquez González lideró equipos de medios, growth y SEO en Santander, BCI, BICE y Scotiabank durante más de 15 años, en sitios con muchos productos, alto volumen de búsquedas y varios equipos involucrados.",
  },
];

export default function ConsultoriaSeoPage() {
  const url = `${site.url}/consultoria-en-seo/`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": url,
              url,
              name: titulo,
              description: descripcion,
              inLanguage: "es-CL",
              about: { "@id": persona.id },
              isPartOf: { "@id": `${site.url}/#organizacion` },
            },
            {
              "@type": "Service",
              name: "Consultoría SEO y GEO",
              serviceType: "Consultor SEO",
              description: descripcion,
              url,
              areaServed: { "@type": "Country", name: "Chile" },
              availableLanguage: "es",
              provider: personaRef,
              brand: { "@id": `${site.url}/#organizacion` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
                { "@type": "ListItem", position: 2, name: "Consultoría SEO" },
              ],
            },
          ],
        }}
      />

      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 md:pt-16">
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          Consultor SEO en Chile
        </h1>
        <p className="mt-6 max-w-[62ch] text-xl leading-relaxed text-gris">
          Soy {persona.nombre}, consultor SEO y GEO en Chile y fundador de Póngale SEO. Ayudo a
          empresas a posicionar en Google y a aparecer en las respuestas de ChatGPT, Gemini,
          Perplexity y los AI Overviews, con más de 15 años de experiencia en marketing digital,
          SEO y growth.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/contacto/#formulario"
            className="rounded-md bg-cobalto px-6 py-3.5 font-semibold text-blanco transition-colors hover:bg-cobalto-oscuro"
          >
            Conversemos
          </Link>
          <Link
            href="/nosotros/"
            className="font-medium text-tinta underline decoration-linea decoration-2 underline-offset-[6px] hover:decoration-tinta"
          >
            Conoce mi trayectoria
          </Link>
        </div>

        <div className="mt-16 grid gap-14 border-t border-linea pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Qué hace un consultor SEO</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Un consultor SEO encuentra qué le impide a tu marca aparecer cuando tus clientes buscan,
              y define qué hacer primero. En concreto:
            </p>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 text-lg leading-relaxed marker:text-gris">
              {tareas.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">SEO y GEO en un mismo trabajo</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Las búsquedas ya no terminan en una lista de diez enlaces. Muchas empiezan con un
              resumen con IA o directamente en un asistente. Google ha explicado que sus funciones de
              IA se apoyan en los mismos sistemas de búsqueda, así que el trabajo parte por el SEO de
              siempre y suma lo que hace que un contenido sea citable: respuestas directas, autoría
              visible, entidades claras y fuentes externas que hablen de tu marca.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Es el tema que investigo y enseño: lo expuse en el{" "}
              <Link
                href="/expuse-en-el-cric-chile-2025-sobre-seo-en-la-era-de-la-inteligencia-artificial/"
                className="font-medium text-cobalto underline underline-offset-4"
              >
                CRIC Chile 2025
              </Link>{" "}
              y en el Summit Duoc 2026, y lo explico en el podcast y el canal de YouTube de Póngale
              SEO.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-linea pt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Experiencia en marcas grandes y reguladas</h2>
          <p className="mt-4 max-w-[70ch] text-lg leading-relaxed">
            Lideré equipos de medios, growth y SEO en Santander, BCI, BICE y Scotiabank: sitios con
            muchos productos, alto volumen de búsquedas y varios equipos que opinan sobre cada
            página. De ahí viene el foco en priorizar, medir y dejar planes que un equipo real pueda
            ejecutar. También soy docente del módulo de SEO del Diplomado de Marketing Digital de la
            FEN, Universidad de Chile.
          </p>
          <p className="mt-4 max-w-[70ch] text-lg leading-relaxed">
            En paralelo, he asesorado como consultor independiente a empresas de rubros muy
            distintos, desde servicios legales y ecommerce hasta tecnología y seguros. Puedes ver{" "}
            <Link href="/nosotros/#asesorias" className="font-medium text-cobalto underline underline-offset-4">
              las empresas que han confiado en mi asesoría
            </Link>
            .
          </p>
        </div>

        <div className="mt-16 border-t border-linea pt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Cómo trabajo</h2>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-gris">
            Cinco etapas que puedes contratar juntas o por separado:
          </p>
          <ol className="mt-8 grid gap-6 md:grid-cols-2">
            {servicios.map((s, i) => (
              <li key={s.slug} className="rounded-xl border border-linea bg-blanco p-6">
                <p className="text-[15px] text-gris">Etapa {i + 1}</p>
                <h3 className="mt-1 text-lg font-semibold">
                  <Link href={`/servicios/${s.slug}/`} className="hover:text-cobalto">
                    {s.nombre}
                  </Link>
                </h3>
                <p className="mt-2 leading-relaxed text-gris">{s.resumen}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-linea pt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Consultor SEO o agencia</h2>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed">
            No hay una respuesta única. Esta tabla resume cuándo conviene cada uno:
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-tinta">
                  <th className="py-3 pr-4 font-semibold"></th>
                  <th className="py-3 pr-4 font-semibold">Consultor SEO</th>
                  <th className="py-3 font-semibold">Agencia SEO</th>
                </tr>
              </thead>
              <tbody>
                {comparacion.map((c) => (
                  <tr key={c.aspecto} className="border-b border-linea align-top">
                    <th scope="row" className="py-3 pr-4 font-medium">
                      {c.aspecto}
                    </th>
                    <td className="py-3 pr-4 text-gris">{c.consultor}</td>
                    <td className="py-3 text-gris">{c.agencia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Faq items={preguntas} />
      <Cierre />
    </>
  );
}
