"use client";

import Link from "next/link";
import { useRef } from "react";
import { nav } from "@/lib/site";

// Los enlaces se renderizan en el HTML del servidor (rastreables);
// el JS solo cierra el menú al elegir una opción.
export function MenuMovil() {
  const ref = useRef<HTMLDetailsElement>(null);
  const cerrar = () => ref.current?.removeAttribute("open");

  return (
    <details ref={ref} className="menu-movil relative sm:hidden">
      <summary
        aria-label="Abrir menú"
        className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-linea text-tinta"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </summary>
      <ul className="absolute right-0 top-12 w-52 rounded-md border border-linea bg-blanco py-2 shadow-lg">
        {nav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={cerrar}
              className="block px-4 py-3 text-[16px] text-tinta hover:bg-papel hover:text-cobalto"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
