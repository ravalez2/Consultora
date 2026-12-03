import Link from "next/link";
import { servicios } from "@/lib/servicios";

// Los servicios son etapas consecutivas, por eso van numerados y conectados.
export function LineaProduccion() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-xl border border-linea bg-linea md:grid-cols-5">
      {servicios.map((s, i) => (
        <li key={s.slug} className="group relative bg-blanco">
          <Link
            href={`/servicios/${s.slug}`}
            className="flex h-full flex-col p-6 transition-colors hover:bg-papel"
          >
            <span className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-tinta text-sm font-semibold tabular-nums group-hover:border-cobalto group-hover:bg-cobalto group-hover:text-blanco">
                {i + 1}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px flex-1 bg-linea md:block group-last:md:hidden"
              />
            </span>
            <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight">{s.nombre}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-gris">{s.resumen}</p>
            <span className="mt-auto pt-6 text-[15px] font-medium text-cobalto underline-offset-4 group-hover:underline">
              Ver detalle
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
