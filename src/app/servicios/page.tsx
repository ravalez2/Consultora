import type { Metadata } from "next";
import Link from "next/link";
import { LineaProduccion } from "@/components/LineaProduccion";
import { Cierre } from "@/components/Cierre";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Servicios de SEO, GEO y AEO",
  description:
    "Diagnóstico, auditoría SEO/GEO, plan de optimización, esquemas de contenido citable y producción de videos, podcasts, notas y contenido para redes optimizados para GEO.",
  alternates: { canonical: "/servicios/" },
  openGraph: {
    title: "Servicios de SEO, GEO y AEO | Póngale SEO",
    description:
      "Diagnóstico, auditoría SEO/GEO, plan de optimización, esquemas de contenido citable y producción de contenidos optimizados para GEO.",
    url: "/servicios/",
  },
};

const preguntas = [
  {
    q: "¿Por dónde conviene partir?",
    a: "Recomendamos partir por la auditoría SEO/GEO. Muestra qué le impide a tu sitio posicionar en Google y aparecer en las respuestas de la IA, y deja una lista de hallazgos priorizada. Con eso queda claro qué otras etapas necesitas y en qué orden.",
  },
  {
    q: "¿Puedo contratar solo una etapa?",
    a: "Sí. Cada etapa entrega algo concreto que tu equipo puede usar por sí solo. Puedes partir por una y sumar las siguientes cuando lo necesites.",
  },
  {
    q: "¿Con qué tipo de empresas trabajan?",
    a: "Con cualquier empresa que necesite posicionar en buscadores: pymes, empresas de servicios, ecommerce y marcas grandes. El método es el mismo; cambian el alcance y los plazos.",
  },
  {
    q: "¿Los servicios incluyen GEO o solo SEO?",
    a: "Las dos cosas. Cada etapa revisa cómo apareces en Google y en las respuestas de ChatGPT, Gemini, Perplexity y los AI Overviews, porque los motores de IA se apoyan en lo que ya está bien posicionado en la web.",
  },
];

export default function ServiciosPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 md:pt-20">
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          Servicios de SEO, GEO y AEO
        </h1>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-gris">
          Cada etapa entrega algo concreto y usable por tu equipo. Puedes contratar la línea
          completa o partir por la etapa que necesites. Si buscas a un consultor que te acompañe en
          todo el proceso, revisa la{" "}
          <Link href="/consultoria-en-seo/" className="font-medium text-cobalto underline underline-offset-4">
            consultoría SEO y GEO en Chile
          </Link>
          .
        </p>
        <div className="mt-12">
          <LineaProduccion />
        </div>

        <div className="mt-16 grid gap-12 border-t border-linea pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Por dónde partir</h2>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">
              Para la mayoría de las empresas, el mejor punto de partida es la{" "}
              <Link href="/servicios/auditoria-seo-geo/" className="font-medium text-cobalto underline underline-offset-4">
                auditoría SEO/GEO
              </Link>
              . Revisa el sitio de punta a punta (rastreo, indexación, velocidad, contenidos, datos
              estructurados y entidades) y entrega los hallazgos ordenados por impacto y esfuerzo.
            </p>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">
              Con la auditoría en la mano se ve qué más hace falta: medir la visibilidad de tu marca
              en la IA, armar un plan de trabajo para tu equipo, ordenar los contenidos por temas o
              producirlos con nosotros.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Para quién son</h2>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">
              Para cualquier empresa que necesite aparecer cuando sus clientes buscan: pymes, empresas
              de servicios, ecommerce y marcas grandes. No importa el rubro ni la plataforma del
              sitio. Lo que cambia entre un proyecto y otro es el alcance, no el método.
            </p>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed">
              Todas las etapas trabajan SEO y GEO a la vez: que te encuentren en Google y que los
              motores de IA te citen como fuente.
            </p>
          </div>
        </div>
      </section>
      <Faq items={preguntas} />
      <Cierre />
    </>
  );
}
