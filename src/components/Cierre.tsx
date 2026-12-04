import Link from "next/link";

export function Cierre() {
  return (
    <section className="bg-tinta text-papel">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Conversemos sobre tu marca.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-papel/70">
            Cuéntanos dónde quieres aparecer y qué contenidos tienes hoy. Te respondemos con una
            propuesta para partir.
          </p>
        </div>
        <Link
          href="/contacto/#formulario"
          className="shrink-0 rounded-md bg-resaltador px-6 py-3.5 font-semibold text-tinta transition-colors hover:bg-blanco"
        >
          Conversemos
        </Link>
      </div>
    </section>
  );
}
