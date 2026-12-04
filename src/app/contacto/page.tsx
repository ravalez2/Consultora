import type { Metadata } from "next";
import { Formulario } from "./Formulario";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Agenda un diagnóstico de SEO y visibilidad en motores de IA con Póngale SEO.",
  alternates: { canonical: "/contacto/" },
};

const pasos = [
  "Nos cuentas qué necesitas en este formulario.",
  "Te respondemos dentro de 1 día hábil para coordinar una reunión de 30 minutos.",
  "En la reunión revisamos tu sitio y tu categoría, y te proponemos por dónde partir.",
];

export default function ContactoPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-14 px-5 pb-24 pt-14 sm:px-8 md:grid-cols-[1fr_1.4fr] md:pt-20">
      <div>
        <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
          Agenda un diagnóstico
        </h1>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-gris">
          La primera reunión no tiene costo. Salimos de ella con una idea clara de dónde estás y
          qué conviene hacer primero.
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
        <p className="mt-10 text-[15px] text-gris">
          ¿Prefieres el email? Escríbenos a{" "}
          <a href={`mailto:${site.email}`} className="font-medium text-tinta underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      </div>
      <Formulario />
    </section>
  );
}
