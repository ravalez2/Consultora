import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cierre } from "@/components/Cierre";
import { Canales } from "@/components/Canales";
import { JsonLd } from "@/components/JsonLd";
import { perfilesPersona, persona, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rafael Vásquez González, consultor SEO y GEO",
  description:
    "Póngale SEO une experiencia en SEO, growth y contenidos en grandes marcas con investigación aplicada en visibilidad en motores de IA.",
  alternates: { canonical: "/nosotros/" },
  openGraph: {
    title: "Rafael Vásquez González, consultor SEO y GEO | Póngale SEO",
    description:
      "Póngale SEO une experiencia en SEO, growth y contenidos en grandes marcas con investigación aplicada en visibilidad en motores de IA.",
    url: "/nosotros/",
  },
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
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${site.url}/nosotros/`,
              url: `${site.url}/nosotros/`,
              name: "Rafael Vásquez González, consultor SEO y GEO en Chile",
              inLanguage: "es-CL",
              mainEntity: { "@id": persona.id },
            },
            {
              "@type": "Person",
              "@id": persona.id,
              name: persona.nombre,
              alternateName: "Rafael Vásquez, Póngale SEO",
              jobTitle: persona.cargo,
              description:
                "Consultor SEO y GEO en Chile, fundador de Póngale SEO, con más de 15 años en marketing digital, SEO y growth en la banca chilena. Docente del módulo de SEO del Diplomado de Marketing Digital de la FEN, Universidad de Chile.",
              image: persona.imagen,
              url: `${site.url}/nosotros/`,
              worksFor: { "@id": `${site.url}/#organizacion` },
              nationality: { "@type": "Country", name: "Chile" },
              homeLocation: { "@type": "Place", name: "Santiago, Chile" },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Pontificia Universidad Católica de Chile",
                url: "https://www.uc.cl/",
              },
              affiliation: {
                "@type": "CollegeOrUniversity",
                name: "Facultad de Economía y Negocios, Universidad de Chile",
                url: "https://fen.uchile.cl/",
              },
              hasCredential: [
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "degree",
                  name: "Magíster en Procesamiento y Gestión de la Información",
                  recognizedBy: { "@type": "CollegeOrUniversity", name: "Pontificia Universidad Católica de Chile" },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "certificate",
                  name: "Certificación en SEO",
                  recognizedBy: { "@type": "Organization", name: "Moz Academy" },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "certificate",
                  name: "Certificación en growth",
                  recognizedBy: { "@type": "Organization", name: "Reforge" },
                },
              ],
              knowsAbout: [
                "SEO",
                "Generative Engine Optimization (GEO)",
                "Answer Engine Optimization (AEO)",
                "AI Overviews",
                "SEO técnico",
                "Growth marketing",
                "SEO para la banca",
              ],
              sameAs: perfilesPersona(),
            },
          ],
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
            <p>
              Fuera de Póngale SEO publica su trayectoria, charlas y docencia en{" "}
              <a href={persona.sitioPersonal} rel="me" className="font-medium text-cobalto underline underline-offset-4">
                rafaelvasquez.info
              </a>
              {persona.linkedin && (
                <>
                  {" "}y en{" "}
                  <a href={persona.linkedin} rel="me noopener noreferrer" target="_blank" className="font-medium text-cobalto underline underline-offset-4">
                    LinkedIn
                  </a>
                </>
              )}
              . Si buscas un consultor para tu marca, revisa cómo trabaja en{" "}
              <Link href="/consultoria-en-seo/" className="font-medium text-cobalto underline underline-offset-4">
                consultoría SEO en Chile
              </Link>
              .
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
