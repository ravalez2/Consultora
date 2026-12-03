import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <h1 className="text-4xl font-semibold tracking-tight">Esta página no existe</h1>
      <p className="mt-4 text-lg text-gris">Puede que el enlace esté mal escrito o que la página se haya movido.</p>
      <Link href="/" className="mt-8 inline-block font-medium text-cobalto underline underline-offset-4">
        Volver al inicio
      </Link>
    </section>
  );
}
