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

// Canales donde Rafael publica contenido. También se usan en schema (sameAs).
export const canales = [
  {
    nombre: "Podcast Póngale SEO",
    plataforma: "Spotify",
    usuario: "Póngale SEO",
    url: "https://open.spotify.com/show/5gh5By5T3Pu5fdw2TBLHXl",
    texto: "Episodios para escuchar sobre SEO, GEO y cómo cambian las búsquedas con la IA.",
  },
  {
    nombre: "YouTube",
    plataforma: "YouTube",
    usuario: "@pongaleseo",
    url: "https://www.youtube.com/@pongaleseo",
    texto: "Videos con explicaciones paso a paso y casos prácticos.",
  },
  {
    nombre: "Instagram",
    plataforma: "Instagram",
    usuario: "@pongale_seo",
    url: "https://www.instagram.com/pongale_seo/",
    texto: "Consejos breves y carruseles para aplicar de inmediato.",
  },
  {
    nombre: "TikTok",
    plataforma: "TikTok",
    usuario: "@pongale.seo",
    url: "https://www.tiktok.com/@pongale.seo",
    texto: "Tips de SEO y GEO en menos de un minuto.",
  },
];

export const nav = [
  { href: "/servicios", label: "Servicios" },
  { href: "/blog", label: "Blog" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];
