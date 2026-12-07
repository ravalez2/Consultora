// Videos de YouTube (@pongaleseo) asociados a artículos del blog.
// Para sumar uno: agrega aquí su ID y datos, y pon "video": "<ID>" en el artículo (content/posts/*.json).
export type Video = {
  id: string;
  titulo: string;
  descripcion: string;
  // Fecha de publicación en YouTube (ISO 8601) y duración en segundos.
  publicado: string;
  segundos: number;
  // Los shorts se muestran en formato vertical.
  short: boolean;
};

export const videos: Record<string, Video> = {
  "2WlgAFk4C_s": {
    id: "2WlgAFk4C_s",
    titulo: "Modelo Triple A, \"AAA\" para optimización GEO, SEO & AEO.",
    descripcion: "Anclas, Anatomía y Autoridad. Son las \"AAA\" que te ayudarán a comenzar una estrategia para posicionarte en los resultados de la IA (SEO, GEO, AEO).",
    publicado: "2026-12-07T05:41:41-08:00",
    segundos: 194,
    short: true,
  },
  "ICNZMvcS-9g": {
    id: "ICNZMvcS-9g",
    titulo: "¿Qué son las intenciones de búsqueda?",
    descripcion: "Las categorías de intención de búsqueda en SEO: formas de clasificar cómo buscan las personas para posicionar con las respuestas correctas.",
    publicado: "2026-11-18T13:15:21-08:00",
    segundos: 154,
    short: true,
  },
  "1YOVnsthLzc": {
    id: "1YOVnsthLzc",
    titulo: "¿Cómo aparecer en el resumen de la IA de Google?",
    descripcion: "Cómo puedes aparecer en los AI Overviews y en AI Mode de Google.",
    publicado: "2026-11-20T14:53:47-08:00",
    segundos: 154,
    short: true,
  },
  q5dgj6WUFeQ: {
    id: "q5dgj6WUFeQ",
    titulo: "El SEO no es gratis",
    descripcion: "Por qué el SEO requiere inversión en distintos ámbitos y por qué vale la pena hacerla.",
    publicado: "2024-10-27T20:00:39-07:00",
    segundos: 93,
    short: true,
  },
  "9IjvLuDpdO0": {
    id: "9IjvLuDpdO0",
    titulo: "¿SEO y SEM al mismo tiempo?",
    descripcion: "Por qué una estrategia de SEO debe ir en paralelo con una de SEM.",
    publicado: "2024-10-26T20:00:05-07:00",
    segundos: 97,
    short: true,
  },
  "7-9i3mYffaU": {
    id: "7-9i3mYffaU",
    titulo: "¿Qué es la indexación en el SEO?",
    descripcion: "Qué significa que Google indexe una página, explicado de forma simple.",
    publicado: "2024-10-20T20:00:10-07:00",
    segundos: 89,
    short: true,
  },
  JjhTdSSvICg: {
    id: "JjhTdSSvICg",
    titulo: "¿Debo tener un blog para mejorar el SEO?",
    descripcion: "El rol del blog en el SEO de hoy y las variantes que conviene considerar.",
    publicado: "2024-10-29T20:00:20-07:00",
    segundos: 143,
    short: true,
  },
  A6JesWsoEnc: {
    id: "A6JesWsoEnc",
    titulo: "Importancia de una estrategia de SEO",
    descripcion: "Por qué es importante tener una estrategia de SEO dentro del marketing digital de tu marca.",
    publicado: "2024-10-19T17:58:45-07:00",
    segundos: 177,
    short: true,
  },
  "U-LZOFBZsIY": {
    id: "U-LZOFBZsIY",
    titulo: "¿Cómo realizar un keyword research?",
    descripcion: "Lo esencial para iniciar tu keyword research y elegir las palabras foco de tu proyecto.",
    publicado: "2024-10-20T04:31:29-07:00",
    segundos: 100,
    short: true,
  },
  oonQRtR1oRM: {
    id: "oonQRtR1oRM",
    titulo: "¿Qué es el SEO? Explicación simple",
    descripcion: "Qué es el SEO (Search Engine Optimization), explicado en palabras simples.",
    publicado: "2024-10-19T15:46:12-07:00",
    segundos: 134,
    short: true,
  },
  USCsOspz1Zo: {
    id: "USCsOspz1Zo",
    titulo: "¿Cómo optimizar el SEO con inteligencia artificial?",
    descripcion: "Cómo la inteligencia artificial ayuda a potenciar y acelerar las optimizaciones de una estrategia de SEO.",
    publicado: "2024-11-09T19:00:21-08:00",
    segundos: 165,
    short: true,
  },
  XFzGB9Sa06Q: {
    id: "XFzGB9Sa06Q",
    titulo: "Instagram y TikTok son aliados para el SEO",
    descripcion: "Por qué una estrategia de SEO debe optimizar todos los activos digitales de la marca, no solo el sitio web.",
    publicado: "2024-11-11T19:00:21-08:00",
    segundos: 92,
    short: true,
  },
};
