import Link from "next/link";

type Caso = { situacion: string; remate: string; texto: string; servicio: string };

// Situaciones reales del cliente: ya dio el primer paso y ahora necesita que lo encuentren.
const grupos: { titulo: string; casos: Caso[] }[] = [
  {
    titulo: "Si estás partiendo",
    casos: [
      {
        situacion: "Ya te armaste la página en Next.js.",
        remate: "Póngale SEO a esa página.",
        texto:
          "Revisamos que Google y la IA puedan leerla: rastreo, velocidad, metadatos, datos estructurados y respuestas claras en cada página.",
        servicio: "auditoria-seo-geo",
      },
      {
        situacion: "Ya compraste los micrófonos para tu podcast.",
        remate: "Póngale SEO a ese guion.",
        texto:
          "Escribimos guiones que responden las preguntas de tu audiencia, con títulos, capítulos y transcripción para que cada episodio se pueda encontrar y citar.",
        servicio: "produccion-de-contenidos-geo",
      },
      {
        situacion: "Ya empezaste a escribir en tu blog.",
        remate: "Póngale SEO a esos artículos.",
        texto:
          "Definimos qué preguntas debe responder cada artículo y cómo estructurarlo para que posicione y la IA lo use como fuente.",
        servicio: "esquemas-de-contenido-citable",
      },
    ],
  },
  {
    titulo: "Si creas contenido",
    casos: [
      {
        situacion: "Ya grabaste tu video para YouTube.",
        remate: "Póngale SEO a ese video.",
        texto:
          "Optimizamos título, descripción, capítulos y transcripción para que el video aparezca en YouTube, en Google y en las respuestas de la IA.",
        servicio: "produccion-de-contenidos-geo",
      },
      {
        situacion: "Ya diste la charla y quedó grabada.",
        remate: "Póngale SEO a esa charla.",
        texto:
          "La convertimos en artículo, clips y preguntas frecuentes para que tus ideas sigan apareciendo cuando alguien busque el tema.",
        servicio: "esquemas-de-contenido-citable",
      },
      {
        situacion: "Ya publicas en redes todos los días.",
        remate: "Póngale SEO a esos posts.",
        texto:
          "Ajustamos textos, subtítulos y temas para que tus publicaciones también funcionen como respuesta en buscadores y motores de IA.",
        servicio: "produccion-de-contenidos-geo",
      },
    ],
  },
  {
    titulo: "Si tienes una marca",
    casos: [
      {
        situacion: "Ya le preguntaste a ChatGPT por tu categoría y tu marca no apareció.",
        remate: "Póngale GEO a tu marca.",
        texto:
          "Medimos en qué preguntas apareces, quién aparece en tu lugar y qué fuentes cita la IA, y te decimos por dónde partir.",
        servicio: "diagnostico",
      },
      {
        situacion: "Ya bajó tu tráfico desde que Google muestra respuestas con IA.",
        remate: "Póngale GEO a ese contenido.",
        texto:
          "Identificamos qué páginas perdieron clics y las reescribimos para que sean la fuente citada en esas respuestas.",
        servicio: "plan-de-optimizacion",
      },
      {
        situacion: "Ya tienes las preguntas que tus clientes te hacen todos los días.",
        remate: "Póngale AEO a esas respuestas.",
        texto:
          "Las convertimos en contenido con respuestas directas y datos estructurados, listo para que Google y la IA lo muestren.",
        servicio: "esquemas-de-contenido-citable",
      },
    ],
  },
];

export function YAhoraQue() {
  return (
    <section aria-labelledby="y-ahora-que" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div className="max-w-2xl">
        <h2 id="y-ahora-que" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          ¿Y ahora qué?
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-gris">
          Ya diste el primer paso. Ahora hay que lograr que te encuentren en Google y que la IA te
          cite.
        </p>
      </div>

      <div className="mt-12 space-y-12">
        {grupos.map((g) => (
          <div key={g.titulo}>
            <h3 className="text-lg font-semibold">{g.titulo}</h3>
            <ul className="mt-5 grid gap-5 md:grid-cols-3">
              {g.casos.map((c) => (
                <li key={c.remate} className="flex flex-col rounded-xl border border-linea bg-blanco p-6">
                  <p className="leading-snug text-gris">
                    {c.situacion} <span className="whitespace-nowrap text-tinta">¿Y ahora qué?</span>
                  </p>
                  <p className="mt-3 text-xl font-semibold leading-snug tracking-tight">{c.remate}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-gris">{c.texto}</p>
                  <Link
                    href={`/servicios/${c.servicio}/`}
                    className="mt-auto pt-5 text-[15px] font-medium text-cobalto underline-offset-4 hover:underline"
                  >
                    Ver cómo lo hacemos
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
