import { JsonLd } from "./JsonLd";

type Item = { q: string; a: string };

export function Faq({ items, titulo = "Preguntas frecuentes" }: { items: Item[]; titulo?: string }) {
  return (
    <section aria-labelledby="faq" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((i) => ({
            "@type": "Question",
            name: i.q,
            acceptedAnswer: { "@type": "Answer", text: i.a },
          })),
        }}
      />
      <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2 id="faq" className="text-3xl font-semibold tracking-tight">
          {titulo}
        </h2>
        <div className="divide-y divide-linea border-y border-linea">
          {items.map((i) => (
            <details key={i.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3>{i.q}</h3>
                <span
                  aria-hidden="true"
                  className="mt-1 text-gris transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-gris">{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
