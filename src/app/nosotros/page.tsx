import type { Metadata } from "next";
import Image from "next/image";
import { Cierre } from "@/components/Cierre";
import { Canales } from "@/components/Canales";
import { JsonLd } from "@/components/JsonLd";
import { canales, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Póngale SEO une experiencia en SEO, growth y contenidos en grandes marcas con investigación aplicada en visibilidad en motores de IA.",
  alternates: { canonical: "/nosotros/" },
};

// Edita estos textos con la información real del equipo.
const principios = [
  {
    titulo: "Medimos antes de opinar",
    texto: "Cada recomendación parte de datos de tu categoría: búsquedas, respuestas de IA y fuentes citadas.",
  },
  {
    titulo: "Entregables que se usan",
    texto: "Planes y contenidos que tu equipo puede ejecutar, no informes que se quedan en una carpeta.",
  },
  {
    titulo: "SEO como base, IA como horizonte",
    texto: "Los motores de IA se alimentan de la web. Por eso trabajamos ambos frentes a la vez.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": `${site.url}/nosotros/#rafael`,
          name: "Rafael Vásquez González",
          jobTitle: "Consultor SEO y GEO",
          image: `${site.url}/img/rafael-vasquez-gonzalez.jpg`,
          url: `${site.url}/nosotros/`,
          worksFor: { "@id": `${site.url}/#organizacion` },
          alumniOf: "Pontificia Universidad Católica de Chile",
          knowsAbout: ["SEO", "GEO", "AEO", "Growth marketing"],
          sameAs: canales.map((c) => c.url),
        }}
      />
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 md:pt-20">
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          SEO para buscadores y para la IA
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-gris">
          Póngale SEO nace de una pregunta que hoy se hacen muchas marcas: si los clientes ya no
          solo buscan en Google, sino que le preguntan a una IA, ¿cómo te aseguras de que tu marca
          esté en esa respuesta?
        </p>

        <div className="mt-16 grid gap-12 border-t border-linea pt-12 md:grid-cols-[1fr_1.6fr]">
          <div>
            <Image
              src="/img/rafael-vasquez-gonzalez.jpg"
              alt="Rafael Vásquez González, fundador de Póngale SEO"
              width={900}
              height={900}
              sizes="(min-width: 768px) 320px, 100vw"
              className="mb-6 aspect-square w-full max-w-xs rounded-xl border border-linea object-cover"
            />
            <h2 className="text-2xl font-semibold tracking-tight">Rafael Vásquez González</h2>
            <p className="mt-1 text-gris">Fundador</p>
          </div>
          <div className="max-w-[62ch] space-y-4 text-lg leading-relaxed">
            <p>
              Rafael Vásquez González es consultor en SEO y GEO en Chile, con más de 15 años en
              marketing digital, SEO y growth, liderando equipos de medios, growth y SEO en la
              banca: Santander, BCI, BICE y Scotiabank.
            </p>
            <p>
              Es docente del módulo de SEO del Diplomado de Marketing Digital de la FEN,
              Universidad de Chile. Ha sido speaker en SEO Day, SEO Night, CRIC Chile y el Summit
              Duoc 2026.
            </p>
            <p>
              Es magíster en Procesamiento y Gestión de la Información de la PUC, con
              certificaciones en SEO de Moz Academy y Reforge.
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-linea pt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Cómo pensamos el trabajo</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3">
            {principios.map((p) => (
              <div key={p.titulo}>
                <h3 className="text-lg font-semibold">{p.titulo}</h3>
                <p className="mt-2 leading-relaxed text-gris">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Canales />
      <Cierre />
    </>
  );
}
