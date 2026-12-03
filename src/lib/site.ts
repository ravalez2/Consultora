// Datos generales del sitio. Edita aquí nombre, dominio y contacto.
export const site = {
  name: "Fábrica GEO",
  tagline: "Consultora de posicionamiento en buscadores y motores de IA",
  description:
    "Fábrica GEO es una consultora chilena de posicionamiento en buscadores. Hacemos SEO, GEO y AEO: diagnóstico, auditorías, planes de optimización y contenidos que los motores de IA pueden citar.",
  // Cambia NEXT_PUBLIC_SITE_URL en Hostinger cuando tengas el dominio definitivo.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fabricageo.cl").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contacto@fabricageo.cl",
  city: "Santiago",
  country: "Chile",
  locale: "es_CL",
};

export const nav = [
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];
