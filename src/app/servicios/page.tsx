import type { Metadata } from "next";
import { LineaProduccion } from "@/components/LineaProduccion";
import { Cierre } from "@/components/Cierre";

export const metadata: Metadata = {
  title: "Servicios de SEO, GEO y AEO",
  description:
    "Diagnóstico, auditoría SEO/GEO, plan de optimización, esquemas de contenido citable y producción de videos, podcasts, notas y contenido para redes optimizados para GEO.",
  alternates: { canonical: "/servicios/" },
};

export default function ServiciosPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-14 sm:px-8 md:pt-20">
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          Servicios
        </h1>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-gris">
          Cada etapa entrega algo concreto y usable por tu equipo. Puedes contratar la línea
          completa o partir por la etapa que necesites.
        </p>
        <div className="mt-12">
          <LineaProduccion />
        </div>
      </section>
      <Cierre />
    </>
  );
}
