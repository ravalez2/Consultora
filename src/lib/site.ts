// Datos generales del sitio. Edita aquí nombre, dominio y contacto.
export const site = {
  name: "Póngale SEO",
  tagline: "Consultora de posicionamiento en buscadores y motores de IA",
  description:
    "Póngale SEO es una consultora chilena de posicionamiento en buscadores. Hacemos SEO, GEO y AEO: diagnóstico, auditorías, planes de optimización y producción de videos, podcasts, notas y contenidos para redes que los motores de IA pueden citar.",
  // Cambia NEXT_PUBLIC_SITE_URL en Hostinger cuando tengas el dominio definitivo.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://pongaleseo.cl").replace(/\/$/, ""),
  // Casilla que recibe los mensajes del formulario. No se muestra en el sitio.
  contactTo: process.env.CONTACT_TO ?? "hola@rafaelvasquez.info",
  city: "Santiago",
  country: "Chile",
  locale: "es_CL",
};

export const nav = [
  { href: "/servicios", label: "Servicios" },
  { href: "/blog", label: "Blog" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];
