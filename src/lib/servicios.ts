export type Servicio = {
  slug: string;
  nombre: string;
  resumen: string;
  descripcion: string;
  entregables: string[];
  paraQuien: string;
  pregunta: { q: string; a: string };
  // Bloque opcional que se muestra bajo la descripción en la página del servicio.
  bloque?: { titulo: string; items: string[] };
};

// El orden importa: es la línea de producción, de la primera reunión al contenido publicado.
export const servicios: Servicio[] = [
  {
    slug: "diagnostico",
    nombre: "Diagnóstico",
    resumen:
      "Medimos cómo aparece tu marca hoy en Google y en las respuestas de ChatGPT, Gemini, Perplexity y AI Overviews.",
    descripcion:
      "Partimos por una foto honesta: qué búsquedas te traen tráfico, en qué preguntas de IA apareces, en cuáles aparece tu competencia y qué fuentes están citando los motores cuando hablan de tu categoría.",
    entregables: [
      "Mapa de preguntas y búsquedas clave de tu categoría",
      "Visibilidad de tu marca y tu competencia en respuestas de IA",
      "Fuentes que los motores citan hoy en tu rubro",
      "Prioridades para los próximos 90 días",
    ],
    paraQuien: "Empresas que quieren saber dónde están antes de invertir en contenido u optimización.",
    pregunta: {
      q: "¿Cuánto demora el diagnóstico?",
      a: "Entre dos y tres semanas, según la cantidad de mercados y líneas de negocio que haya que medir.",
    },
  },
  {
    slug: "auditoria-seo-geo",
    nombre: "Auditoría SEO/GEO",
    resumen:
      "Revisamos tu sitio de punta a punta: técnica, contenidos, datos estructurados y señales que usan buscadores y modelos de IA.",
    descripcion:
      "Una auditoría que no se queda en el SEO clásico. Además de rastreo, indexación, velocidad y arquitectura, revisamos si tus páginas son legibles y citables para los modelos de IA: claridad de entidades, schema, respuestas directas y autoridad de las fuentes.",
    entregables: [
      "Auditoría técnica: rastreo, indexación, rendimiento y arquitectura",
      "Revisión de contenidos y canibalizaciones",
      "Datos estructurados y entidades de marca",
      "Lista de hallazgos priorizada por impacto y esfuerzo",
    ],
    paraQuien: "Sitios con tráfico estancado, migraciones recientes o que no aparecen en respuestas de IA.",
    pregunta: {
      q: "¿La auditoría incluye la implementación?",
      a: "La auditoría entrega los hallazgos priorizados y la forma de corregirlos. La implementación se puede sumar en el plan de optimización.",
    },
  },
  {
    slug: "plan-de-optimizacion",
    nombre: "Plan de optimización",
    resumen:
      "Convertimos el diagnóstico y la auditoría en una hoja de ruta con responsables, plazos e indicadores.",
    descripcion:
      "Un plan de trabajo que tu equipo puede ejecutar: qué corregir primero, qué contenidos crear o reescribir, cómo medir el avance en buscadores y en motores de IA, y cada cuánto revisar.",
    entregables: [
      "Hoja de ruta trimestral con prioridades",
      "Indicadores de SEO y de visibilidad en IA",
      "Responsables y plazos por iniciativa",
      "Acompañamiento en la ejecución, si lo necesitas",
    ],
    paraQuien: "Equipos de marketing que necesitan ordenar el trabajo y mostrar resultados.",
    pregunta: {
      q: "¿Cómo se mide el avance en motores de IA?",
      a: "Definimos un set fijo de preguntas de tu categoría y medimos periódicamente en cuántas respuestas apareces y si te citan como fuente.",
    },
  },
  {
    slug: "esquemas-de-contenido-citable",
    nombre: "Esquemas de contenido citable",
    resumen:
      "Diseñamos la estructura de contenidos que los motores de IA pueden entender, extraer y citar.",
    descripcion:
      "Definimos los temas, las preguntas que cada página debe responder, el formato de las respuestas y los datos estructurados que las acompañan. Es la arquitectura de contenido pensada para buscadores y para modelos de lenguaje al mismo tiempo.",
    entregables: [
      "Arquitectura de temas (hubs y páginas de apoyo)",
      "Preguntas y respuestas objetivo por página",
      "Plantillas de contenido con estructura citable",
      "Schema recomendado por tipo de página",
    ],
    paraQuien: "Marcas que van a producir contenido y quieren que sirva para SEO y para IA desde el primer día.",
    pregunta: {
      q: "¿Qué hace que un contenido sea citable por la IA?",
      a: "Respuestas directas y verificables, entidades claras, datos propios, buena estructura y una fuente con autoridad en el tema.",
    },
  },
  {
    slug: "produccion-de-contenidos-geo",
    nombre: "Producción de contenidos GEO",
    resumen:
      "Creamos videos, podcasts, notas y contenido para redes pensados para que la IA los encuentre y los cite.",
    descripcion:
      "Producimos contenidos con un solo objetivo: posicionar tu marca en buscadores y en las respuestas de la IA. Son independientes de los contenidos de awareness de tu marca. Escribimos los guiones, grabamos, editamos y publicamos en los formatos y canales donde los motores de IA buscan sus fuentes. Trabajamos como una productora: con edición periodística y producción audiovisual propia.",
    entregables: [
      "Guiones optimizados para GEO",
      "Videos optimizados para GEO",
      "Notas y artículos optimizados para GEO",
      "Podcast 100% optimizado para GEO",
      "Contenido para redes sociales enfocado en posicionamiento",
      "Seguimiento de citas en respuestas de IA",
    ],
    bloque: {
      titulo: "Cómo producimos",
      items: [
        "Edición periodística de cada pieza",
        "Producción audiovisual de principio a fin",
        "Equipo propio de cámaras, micrófonos e iluminación",
        "Grabación, edición y publicación",
      ],
    },
    paraQuien:
      "Marcas que necesitan aparecer en las respuestas de la IA y no tienen un equipo de producción dedicado al posicionamiento.",
    pregunta: {
      q: "¿En qué se diferencian de los contenidos de marca?",
      a: "Los contenidos de awareness buscan alcance y recordación. Los nuestros se diseñan para posicionar: responden preguntas concretas, tienen una estructura que la IA puede citar y se publican donde los motores de IA buscan sus fuentes.",
    },
  },
];

export function getServicio(slug: string) {
  return servicios.find((s) => s.slug === slug);
}

export const faqs = [
  {
    q: "¿Por qué contratar una consultora de SEO y GEO si la IA hoy hace todo?",
    a: "Usamos la IA todos los días para acelerar análisis, investigación y producción. Lo que no entrega es criterio: decidir qué sirve y qué no para tu negocio, entendiendo tus objetivos y a tus clientes. Además, la IA le da la misma respuesta a tu competencia, y para que te cite necesitas lo que ella no puede generar: experiencia real, datos propios y contenidos con autoridad. Nosotros ponemos ese criterio, producimos los contenidos y nos hacemos cargo de medir los resultados.",
  },
  {
    q: "¿Qué es GEO?",
    a: "GEO (Generative Engine Optimization) es optimizar tu marca y tus contenidos para aparecer y ser citado en respuestas generadas por IA, como ChatGPT, Gemini, Perplexity o los AI Overviews de Google.",
  },
  {
    q: "¿Qué es AEO?",
    a: "AEO (Answer Engine Optimization) es preparar el contenido para responder preguntas de forma directa, de modo que buscadores y asistentes lo usen como respuesta.",
  },
  {
    q: "¿El SEO sigue sirviendo?",
    a: "Sí. Los motores de IA se apoyan en lo que encuentran en la web, y gran parte de lo que citan viene de páginas que ya posicionan bien. GEO y AEO se construyen sobre un buen SEO.",
  },
  {
    q: "¿Producen videos y podcasts?",
    a: "Sí. Además de la consultoría, producimos guiones, videos, podcasts, notas y contenido para redes optimizados para GEO, con edición periodística y equipo audiovisual propio.",
  },
  {
    q: "¿Quién es Rafael Vásquez González?",
    a: "Rafael Vásquez González es el fundador de Póngale SEO y consultor en SEO y GEO en Chile. Tiene más de 15 años en marketing digital, SEO y growth, liderando equipos de medios, growth y SEO en la banca: Santander, BCI, BICE y Scotiabank. Es docente del módulo de SEO del Diplomado de Marketing Digital de la FEN, Universidad de Chile, y ha sido speaker en SEO Day, SEO Night, CRIC Chile y el Summit Duoc 2026.",
  },
];
