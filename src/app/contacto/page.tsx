import type { Metadata } from "next";
import Link from "next/link";
import { Formulario } from "./Formulario";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Contacto: conversemos sobre SEO y GEO",
  description: "Conversemos sobre el posicionamiento de tu marca en Google y en las respuestas de la IA.",
  alternates: { canonical: "/contacto/" },
  openGraph: {
    title: "Contacto: conversemos sobre SEO y GEO | Póngale SEO",
    description: "Conversemos sobre el posicionamiento de tu marca en Google y en las respuestas de la IA.",
    url: "/contacto/",
  },
};

const pasos = [
  "Nos cuentas qué necesitas en este formulario.",
  "Te contactamos a la brevedad.",
];

const sugerencias = [
  "La dirección de tu sitio web.",
  "Qué quieres lograr: más visitas desde Google, aparecer en las respuestas de la IA, ordenar tus contenidos o producirlos.",
  "Qué productos o servicios son los más importantes para tu negocio.",
  "Quiénes son tus principales competidores, si los tienes identificados.",
];

const preguntas = [
  {
    q: "¿Con qué tipo de empresas trabajan?",
    a: "Con cualquier empresa que necesite posicionar en buscadores: pymes, empresas de servicios, ecommerce y marcas grandes, de cualquier rubro.",
  },
  {
    q: "¿Por dónde conviene partir?",
    a: "Normalmente por la auditoría SEO/GEO, que muestra qué le impide a tu sitio posicionar en Google y aparecer en la IA. Desde ahí se define qué más hace falta.",
  },
  {
    q: "¿Qué servicios ofrecen?",
    a: "Cinco etapas que se pueden contratar juntas o por separado: diagnóstico de visibilidad en Google y en la IA, auditoría SEO/GEO, plan de optimización, esquemas de contenido citable y producción de contenidos (videos, podcast, notas y redes) optimizados para GEO.",
  },
  {
    q: "¿También trabajan la presencia de mi marca en ChatGPT y los AI Overviews?",
    a: "Sí. Trabajamos SEO y GEO a la vez: que tu sitio posicione en Google y que los motores de IA, como ChatGPT, Gemini, Perplexity y los AI Overviews, mencionen tu marca y la citen como fuente.",
  },
  {
    q: "¿Puedo escribir si solo tengo una duda?",
    a: "Sí. No necesitas tener un proyecto definido: cuéntanos qué te preocupa y vemos juntos si tiene sentido trabajar en conjunto.",
  },
];

export default function ContactoPage() {
  return (
    <>
    <section className="mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-14 sm:px-8 md:grid-cols-[1fr_1.4fr] md:pt-20">
      <div>
        <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          Conversemos
        </h1>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-gris">
          Cuéntanos qué necesitas: posicionar tu sitio, aparecer en las respuestas de la IA o producir
          contenidos para lograrlo. Vemos juntos por dónde partir.
        </p>
        <ol className="mt-10 space-y-5">
          {pasos.map((p, i) => (
            <li key={p} className="flex gap-4">
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-tinta text-sm font-semibold">
                {i + 1}
              </span>
              <span className="leading-relaxed">{p}</span>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-xl font-semibold tracking-tight">Qué conviene contarnos</h2>
        <p className="mt-3 max-w-[46ch] leading-relaxed text-gris">
          No es obligatorio, pero si incluyes esto en tu mensaje la conversación parte con contexto:
        </p>
        <ul className="mt-4 max-w-[46ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-gris">
          {sugerencias.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="mt-6 max-w-[46ch] leading-relaxed text-gris">
          Si quieres conocer antes cómo trabajamos, revisa los{" "}
          <Link href="/servicios/" className="font-medium text-cobalto underline underline-offset-4">
            servicios
          </Link>{" "}
          o la{" "}
          <Link href="/consultoria-en-seo/" className="font-medium text-cobalto underline underline-offset-4">
            consultoría SEO en Chile
          </Link>
          .
        </p>
      </div>
      <div id="formulario" className="scroll-mt-24">
        <Formulario />
      </div>
    </section>
    <Faq items={preguntas} />
    </>
  );
}
