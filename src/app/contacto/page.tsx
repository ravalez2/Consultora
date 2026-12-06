import type { Metadata } from "next";
import { Formulario } from "./Formulario";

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
  "Te respondemos dentro de 1 día hábil para coordinar una conversación.",
  "Revisamos tu caso y te proponemos por dónde partir.",
];

export default function ContactoPage() {
  return (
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
      </div>
      <div id="formulario" className="scroll-mt-24">
        <Formulario />
      </div>
    </section>
  );
}
