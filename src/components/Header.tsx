import Link from "next/link";
import { nav, site } from "@/lib/site";
import { MenuMovil } from "./MenuMovil";

export function Logo() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/img/logo-pongale-seo.png"
      alt={site.name}
      width={419}
      height={160}
      className="h-10 w-auto"
    />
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
          <MenuMovil />
        </nav>
      </div>
    </header>
  );
}
