import type { Metadata } from "next";
import Link from "next/link";
import { RespuestaIA } from "@/components/RespuestaIA";
import { LineaProduccion } from "@/components/LineaProduccion";
import { Faq } from "@/components/Faq";
import { Cierre } from "@/components/Cierre";
import { YAhoraQue } from "@/components/YAhoraQue";
import { Canales } from "@/components/Canales";
import { faqs } from "@/lib/servicios";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const disciplinas = [
  {
    sigla: "SEO",
    nombre: "Search Engine Optimization",
    texto: "Que tu sitio posicione en Google y Bing para las búsquedas que importan a tu negocio.",
  },
  {
    sigla: "GEO",
    nombre: "Generative Engine Optimization",
    texto:
      "Que ChatGPT, Gemini, Perplexity y los AI Overviews mencionen tu marca y la citen como fuente.",
  },
  {
    sigla: "AEO",
    nombre: "Answer Engine Optimization",
    texto:
      "Que tus contenidos respondan preguntas de forma directa, listos para ser usados como respuesta.",
  },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:px-8 md:grid-cols-[1.05fr_1fr] md:pt-24">
        <div>
          <h1 className="text-[2.3rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[3.4rem]">
            Consultora en SEO&nbsp;y&nbsp;GEO, que la IA te cite cuando los clientes pregunten.
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg font-normal leading-relaxed text-gris">
            Consultora de{" "}
            <Link href="/consultoria-en-seo/" className="text-tinta underline decoration-linea underline-offset-4 hover:decoration-tinta">
              Rafael Vásquez González
            </Link>
            , especializada en asesoría para posicionamiento en
            buscadores. Trabajamos en SEO, GEO y AEO para que tu marca aparezca en Google y las
            respuestas de los motores de búsqueda con IA. Además, producimos contenido optimizado
            para que la IA lo cite.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href="/contacto/#formulario"
              className="rounded-md bg-cobalto px-6 py-3.5 font-semibold text-blanco transition-colors hover:bg-cobalto-oscuro"
            >
              Conversemos
            </Link>
            <Link
              href="/servicios"
              className="font-medium text-tinta underline decoration-linea decoration-2 underline-offset-[6px] hover:decoration-tinta"
            >
              Ver servicios
            </Link>
          </div>
        </div>
        <RespuestaIA />
      </section>

      <section className="border-y border-linea bg-blanco">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-3">
          {disciplinas.map((d) => (
            <div key={d.sigla}>
              <p className="text-4xl font-semibold tracking-tight">{d.sigla}</p>
              <p className="mt-1 text-[15px] text-gris">{d.nombre}</p>
              <p className="mt-4 max-w-[38ch] leading-relaxed">{d.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <YAhoraQue />

      <section aria-labelledby="linea" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <h2 id="linea" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Cómo trabajamos
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gris">
            Cinco etapas, de la primera medición al contenido publicado. Puedes contratarlas
            juntas o partir por la que necesites.
          </p>
        </div>
        <div className="mt-12">
          <LineaProduccion />
        </div>
      </section>

      <Faq items={faqs} />
      <Canales />
      <Cierre />
    </>
  );
}
