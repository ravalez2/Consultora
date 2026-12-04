import type { Metadata } from "next";
import Link from "next/link";
import { formatearFecha, getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog de SEO y GEO",
  description:
    "Artículos de Rafael Vásquez sobre SEO, GEO, AEO y posicionamiento en buscadores y motores de IA.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const posts = getPosts();
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 md:pt-20">
      <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-5xl">Blog</h1>
      <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-gris">
        Lo que vamos aprendiendo sobre SEO, GEO y AEO: cómo aparecer en Google y en las respuestas
        de la IA.
      </p>
      <ul className="mt-14 divide-y divide-linea border-y border-linea">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/${p.slug}/`}
              className="group grid gap-2 py-7 md:grid-cols-[11rem_1fr] md:gap-10"
            >
              <time dateTime={p.date} className="text-[15px] text-gris">
                {formatearFecha(p.date)}
              </time>
              <span>
                <span className="block text-xl font-semibold leading-snug tracking-tight group-hover:text-cobalto">
                  {p.title}
                </span>
                <span className="mt-2 block max-w-[70ch] leading-relaxed text-gris">{p.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
