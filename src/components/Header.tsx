import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-tinta">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        <rect x="1" y="9" width="5" height="12" fill="currentColor" />
        <rect x="8.5" y="5" width="5" height="16" fill="currentColor" />
        <rect x="16" y="1" width="5" height="20" fill="#2443c4" />
      </svg>
      {site.name}
    </span>
  );
}

export function Header() {
  return (
    <header className="border-b border-linea bg-papel/90 backdrop-blur supports-[backdrop-filter]:bg-papel/75 sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <Link href="/" aria-label={`${site.name}, inicio`}>
          <Logo />
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-5 text-[15px] sm:gap-8">
          {nav.filter((item) => item.href !== "/contacto").map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden text-gris transition-colors hover:text-tinta sm:inline"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contacto/#formulario"
            className="rounded-md bg-tinta px-4 py-2 font-medium text-papel transition-colors hover:bg-cobalto"
          >
            Conversemos
          </Link>
        </nav>
      </div>
    </header>
  );
}
