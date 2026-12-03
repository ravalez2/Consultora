import Link from "next/link";

export function Cierre() {
  return (
    <section className="bg-tinta text-papel">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Parte por saber dónde estás hoy.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-papel/70">
            En una primera reunión revisamos tu sitio, tu categoría y las preguntas donde te
            gustaría aparecer. Sin costo y sin compromiso.
          </p>
        </div>
        <Link
          href="/contacto"
          className="shrink-0 rounded-md bg-resaltador px-6 py-3.5 font-semibold text-tinta transition-colors hover:bg-blanco"
        >
          Agendar diagnóstico
        </Link>
      </div>
    </section>
  );
}
