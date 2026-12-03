import type { Metadata } from "next";
import { Cierre } from "@/components/Cierre";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Fábrica GEO une experiencia en SEO, growth y contenidos en grandes marcas con investigación aplicada en visibilidad en motores de IA.",
  alternates: { canonical: "/nosotros" },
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
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 md:pt-20">
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          Una fábrica de contenido que la IA puede citar
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-gris">
          Fábrica GEO nace de una pregunta que hoy se hacen muchas marcas: si los clientes ya no
          solo buscan en Google, sino que le preguntan a una IA, ¿cómo te aseguras de que tu marca
          esté en esa respuesta?
        </p>

        <div className="mt-16 grid gap-12 border-t border-linea pt-12 md:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Rafael Vásquez</h2>
            <p className="mt-1 text-gris">Fundador</p>
          </div>
          <div className="max-w-[62ch] space-y-4 text-lg leading-relaxed">
            <p>
              Más de 15 años en marketing digital, SEO y growth, liderando equipos de medios,
              growth y SEO en banca: Santander, BCI, BICE y Scotiabank.
            </p>
            <p>
              Docente del Diplomado de Marketing Digital de la FEN de la Universidad de Chile y
              speaker en SEO Day y CRIC Chile. Magíster en Gestión de la Información (PUC), con
              certificaciones de Moz Academy y Reforge.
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
      <Cierre />
    </>
  );
}
