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

const formacion = [
  { titulo: "Magíster en Procesamiento y Gestión de la Información", institucion: "Pontificia Universidad Católica de Chile" },
  { titulo: "Licenciado en Comunicación Social", institucion: "Universidad Academia de Humanismo Cristiano" },
  { titulo: "Comunicador Audiovisual", institucion: "Instituto Profesional ARCOS" },
  { titulo: "Diplomado en Coaching", institucion: "Pontificia Universidad Católica de Chile" },
  { titulo: "Diplomado en Experiencia de Usuario (UX)", institucion: "Universidad del Pacífico" },
  { titulo: "Diplomado en Marketing Digital", institucion: "Academia Mac" },
  { titulo: "Programa de Analítica Digital", institucion: "University of British Columbia y Digital Analytics Association" },
  { titulo: "Certificaciones en SEO", institucion: "Moz Academy y Reforge" },
  { titulo: "Certificación en growth marketing", institucion: "Reforge" },
];

// Asesorías independientes de Rafael (no son clientes de Póngale SEO ni sus empleadores).
const asesorias = [
  { empresa: "Grupo Defensa y Defensa Deudores", rubro: "Servicios legales", trabajo: "Auditoría SEO completa." },
  { empresa: "Ultra Run", rubro: "Ecommerce deportivo", trabajo: "Campañas de conversión, asesoría en posicionamiento en buscadores e implementación de Google Shopping." },
  { empresa: "Agencia Lámpara", rubro: "Agencia de publicidad digital", trabajo: "Capacitación del equipo en posicionamiento en buscadores." },
  { empresa: "JIDO App", rubro: "Carsharing", trabajo: "Campañas digitales de tráfico, conversión y descarga de la app." },
  { empresa: "GSTI", rubro: "Servicios de tecnología", trabajo: "Campañas de Google Ads para la venta de cursos de arquitectura empresarial." },
  { empresa: "Seguros Zurich/Santander", rubro: "Seguros", trabajo: "Imagen corporativa: retratos fotográficos de toda la compañía, con un estudio montado en sus oficinas." },
  { empresa: "Duschy", rubro: "Ecommerce de artículos para el hogar", trabajo: "Edición de videos de presentación de productos." },
  { empresa: "Clínica Dental CEOS", rubro: "Salud dental", trabajo: "Imagen de marca, gráfica e identidad corporativa." },
];

const principios = [
  {
    titulo: "Mido antes de opinar",
    texto: "Cada recomendación parte de datos de tu categoría: búsquedas, respuestas de IA y fuentes citadas.",
  },
  {
    titulo: "Entregables que se usan",
    texto: "Planes y contenidos que tu equipo puede ejecutar, no informes que se quedan en una carpeta.",
  },
  {
    titulo: "SEO como base, IA como horizonte",
    texto: "Los motores de IA se alimentan de la web. Por eso trabajo ambos frentes a la vez.",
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
                "Consultor SEO y GEO en Chile, fundador de Póngale SEO, con más de 15 años en marketing digital, SEO y growth en la banca chilena. Docente del módulo de SEO del Diplomado de Marketing Digital de la FEN, Universidad de Chile. Magíster en Procesamiento y Gestión de la Información (PUC), licenciado en comunicación social y comunicador audiovisual; director del cortometraje Crecer (2009).",
              image: persona.imagen,
              url: `${site.url}/nosotros/`,
              worksFor: { "@id": `${site.url}/#organizacion` },
              nationality: { "@type": "Country", name: "Chile" },
              homeLocation: { "@type": "Place", name: "Santiago, Chile" },
              alumniOf: [
                { "@type": "CollegeOrUniversity", name: "Pontificia Universidad Católica de Chile", url: "https://www.uc.cl/" },
                { "@type": "CollegeOrUniversity", name: "Universidad Academia de Humanismo Cristiano" },
                { "@type": "EducationalOrganization", name: "Instituto Profesional ARCOS" },
              ],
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
                  credentialCategory: "degree",
                  name: "Licenciatura en Comunicación Social",
                  recognizedBy: { "@type": "CollegeOrUniversity", name: "Universidad Academia de Humanismo Cristiano" },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "degree",
                  name: "Comunicador Audiovisual",
                  recognizedBy: { "@type": "EducationalOrganization", name: "Instituto Profesional ARCOS" },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "certificate",
                  name: "Diplomado en Coaching",
                  recognizedBy: { "@type": "CollegeOrUniversity", name: "Pontificia Universidad Católica de Chile" },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "certificate",
                  name: "Diplomado en Experiencia de Usuario (UX)",
                  recognizedBy: { "@type": "CollegeOrUniversity", name: "Universidad del Pacífico" },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "certificate",
                  name: "Diplomado en Marketing Digital",
                  recognizedBy: { "@type": "EducationalOrganization", name: "Academia Mac" },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  credentialCategory: "certificate",
                  name: "Programa de Analítica Digital",
                  recognizedBy: [{ "@type": "CollegeOrUniversity", name: "University of British Columbia" }, { "@type": "Organization", name: "Digital Analytics Association" }],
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
                  name: "Certificación en growth marketing",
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
                "Analítica digital",
                "Experiencia de usuario (UX)",
                "Producción audiovisual",
                "Fotografía",
                "SEO para la banca",
              ],
              sameAs: perfilesPersona(),
            },
            {
              "@type": "Movie",
              "@id": `${site.url}/nosotros/#crecer`,
              name: "Crecer",
              dateCreated: "2009",
              genre: "Ficción",
              duration: "PT16M",
              countryOfOrigin: { "@type": "Country", name: "Chile" },
              director: { "@id": persona.id },
              author: { "@id": persona.id },
              sameAs: persona.cortometraje,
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

        <div className="mt-16 grid gap-12 border-t border-linea pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Formación</h2>
            <ul className="mt-6 max-w-[56ch] list-disc space-y-3 pl-5 leading-relaxed marker:text-gris">
              {formacion.map((f) => (
                <li key={f.titulo}>
                  <span className="font-medium">{f.titulo}</span>
                  <span className="text-gris">, {f.institucion}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Producción audiovisual</h2>
            <div className="mt-6 max-w-[56ch] space-y-4 leading-relaxed">
              <p>
                Además del SEO, Rafael tiene formación y oficio audiovisual. Dirigió, escribió y montó el
                cortometraje de ficción{" "}
                <a href={persona.cortometraje} rel="noopener" target="_blank" className="font-medium text-cobalto underline underline-offset-4">
                  <em>Crecer</em> (2009)
                </a>
                , registrado en{" "}
                <a href={persona.cinechile} rel="me noopener" target="_blank" className="font-medium text-cobalto underline underline-offset-4">
                  CineChile
                </a>
                .
              </p>
              <p>
                Es fotógrafo de retrato y estudio (
                <a href={persona.fotografia} rel="me noopener" target="_blank" className="font-medium text-cobalto underline underline-offset-4">
                  rafavasquezfoto.com
                </a>
                ) y produce el podcast y los videos de Póngale SEO con equipo propio de cámaras,
                micrófonos e iluminación.
              </p>
            </div>
          </div>
        </div>

        <div id="asesorias" className="mt-16 scroll-mt-24 border-t border-linea pt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Empresas que han confiado en mi asesoría</h2>
          <p className="mt-4 max-w-[70ch] text-lg leading-relaxed">
            Además de mi trabajo a tiempo completo en la banca, llevo años asesorando a empresas
            como consultor independiente en marketing digital, marca, campañas y SEO. Póngale SEO es
            la forma en que hoy ordeno ese trabajo, ahora enfocado en buscadores y en la IA.
          </p>
          <ul className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {asesorias.map((a) => (
              <li key={a.empresa} className="border-l-2 border-linea pl-4">
                <p className="font-semibold">
                  {a.empresa} <span className="font-normal text-gris">· {a.rubro}</span>
                </p>
                <p className="mt-1 leading-relaxed text-gris">{a.trabajo}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-t border-linea pt-12">
          <h2 className="text-2xl font-semibold tracking-tight">Cómo pienso el trabajo</h2>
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
