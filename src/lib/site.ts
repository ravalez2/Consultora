// Datos generales del sitio. Edita aquí nombre, dominio y contacto.
export const site = {
  name: "Póngale SEO",
  tagline: "Consultora de posicionamiento en buscadores y motores de IA",
  description:
    "Póngale SEO es la consultora de posicionamiento en buscadores de Rafael Vásquez González, en Chile. Trabaja SEO, GEO y AEO: diagnóstico, auditorías, planes de optimización y producción de videos, podcasts, notas y contenidos para redes que los motores de IA pueden citar.",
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

// Rafael como entidad (schema Person). Se declara completa en /nosotros/ y el resto
// de las páginas la referencia por su @id, para que Google la lea como una sola persona.
export const persona = {
  id: `${site.url}/nosotros/#rafael`,
  nombre: "Rafael Vásquez González",
  cargo: "Consultor SEO y GEO",
  imagen: `${site.url}/img/rafael-vasquez-gonzalez.jpg`,
  // Perfiles propios fuera de las redes de Póngale SEO. Deja vacío lo que no quieras mostrar.
  linkedin: "https://www.linkedin.com/in/rafaelvasquezgonzalez/",
  sitioPersonal: "https://rafaelvasquez.info/",
  fotografia: "https://rafavasquezfoto.com/",
  cinechile: "https://cinechile.cl/persona/rafael-vasquez-gonzalez/",
  cortometraje: "https://cinechile.cl/pelicula/crecer/",
};

// Referencia corta a Rafael para usar dentro de otros schemas (author, founder).
export const personaRef = {
  "@type": "Person",
  "@id": persona.id,
  name: persona.nombre,
  url: `${site.url}/nosotros/`,
};

// Todos los perfiles que identifican a Rafael (sameAs).
export function perfilesPersona() {
  return [persona.linkedin, persona.sitioPersonal, persona.fotografia, persona.cinechile, ...canales.map((c) => c.url)].filter(Boolean);
}

export const nav = [
  { href: "/servicios", label: "Servicios" },
  { href: "/blog", label: "Blog" },
  { href: "/nosotros", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];
