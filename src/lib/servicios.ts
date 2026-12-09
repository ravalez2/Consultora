export type Servicio = {
  slug: string;
  nombre: string;
  // Title para Google (el sufijo "| Póngale SEO" lo agrega el layout).
  seoTitle: string;
  resumen: string;
  descripcion: string;
  entregables: string[];
  paraQuien: string;
  // Paso a paso de cómo se hace el trabajo.
  pasos: { titulo: string; texto: string }[];
  // Por qué hacerlo así: el criterio propio detrás del servicio.
  criterio: string;
  preguntas: { q: string; a: string }[];
  // Bloque opcional que se muestra bajo la descripción en la página del servicio.
  bloque?: { titulo: string; items: string[] };
};

// El orden importa: es la línea de producción, de la primera reunión al contenido publicado.
export const servicios: Servicio[] = [
  {
    slug: "diagnostico",
    nombre: "Diagnóstico",
    seoTitle: "Diagnóstico SEO y de visibilidad en IA",
    resumen:
      "Mido cómo aparece tu marca hoy en Google y en las respuestas de ChatGPT, Gemini, Perplexity y AI Overviews.",
    descripcion:
      "Parto por una foto honesta: qué búsquedas te traen tráfico, en qué preguntas de IA apareces, en cuáles aparece tu competencia y qué fuentes están citando los motores cuando hablan de tu categoría.",
    entregables: [
      "Mapa de preguntas y búsquedas clave de tu categoría",
      "Visibilidad de tu marca y tu competencia en respuestas de IA",
      "Fuentes que los motores citan hoy en tu rubro",
      "Prioridades para los próximos 90 días",
    ],
    paraQuien: "Empresas que quieren saber dónde están antes de invertir en contenido u optimización.",
    pasos: [
      { titulo: "Defino tu set de preguntas", texto: "Armo un set de preguntas reales de tu categoría, como las haría un cliente en Google o en ChatGPT: comparaciones, precios, recomendaciones y dudas de uso. Ese set se mantiene fijo para poder comparar mes a mes." },
      { titulo: "Mido Google", texto: "Reviso con qué búsquedas apareces hoy, en qué posición, qué páginas de tu sitio responden cada intención y en cuáles búsquedas aparece un resumen con IA antes de los resultados." },
      { titulo: "Mido las respuestas de IA", texto: "Hago las mismas preguntas en ChatGPT, Gemini, Perplexity, AI Overviews y AI Mode. Registro si tu marca aparece, si te citan como fuente con un enlace o solo te mencionan, y qué competidores ocupan ese espacio." },
      { titulo: "Identifico las fuentes", texto: "Listo los sitios, videos, listados y medios que los motores usan para armar las respuestas de tu categoría. Ahí está buena parte del trabajo: muchas veces la IA no cita a la marca, sino a quien habla de ella." },
      { titulo: "Priorizo", texto: "Cierro con una lista de prioridades para los próximos 90 días, ordenadas por impacto y esfuerzo, y con la línea base que usaré para medir el avance." },
    ],
    criterio:
      "Las respuestas de la IA cambian entre una consulta y otra, así que una captura aislada no sirve para tomar decisiones. Por eso mido un set fijo de preguntas y separo siempre los datos de Google, de YouTube y de los motores de IA: el tráfico y las citas en IA son métricas distintas y no se deben mezclar. Es el mismo método que uso para medir mi propia marca cada mes.",
    preguntas: [
      { q: "¿Cuánto demora el diagnóstico?", a: "Entre dos y tres semanas, según la cantidad de mercados y líneas de negocio que haya que medir." },
      { q: "¿Qué necesito entregar para partir?", a: "Acceso de lectura a Google Search Console y Google Analytics, si los tienes, y una conversación para entender tu negocio, tus productos prioritarios y tu competencia. Si no tienes esas herramientas configuradas, el diagnóstico lo indica como primer paso." },
      { q: "¿Sirve si mi sitio es nuevo?", a: "Sí. En un sitio nuevo el diagnóstico muestra quién ocupa hoy las respuestas de tu categoría y qué fuentes usan los motores, que es justo lo que necesitas para decidir por dónde empezar." },
    ],
  },
  {
    slug: "auditoria-seo-geo",
    nombre: "Auditoría SEO/GEO",
    seoTitle: "Auditoría SEO y GEO en Chile",
    resumen:
      "Reviso tu sitio de punta a punta: técnica, contenidos, datos estructurados y señales que usan buscadores y modelos de IA.",
    descripcion:
      "Una auditoría que no se queda en el SEO clásico. Además de rastreo, indexación, velocidad y arquitectura, reviso si tus páginas son legibles y citables para los modelos de IA: claridad de entidades, schema, respuestas directas y autoridad de las fuentes.",
    entregables: [
      "Auditoría técnica: rastreo, indexación, rendimiento y arquitectura",
      "Revisión de contenidos y canibalizaciones",
      "Datos estructurados y entidades de marca",
      "Lista de hallazgos priorizada por impacto y esfuerzo",
    ],
    paraQuien: "Sitios con tráfico estancado, migraciones recientes o que no aparecen en respuestas de IA.",
    pasos: [
      { titulo: "Rastreo e indexación", texto: "Reviso robots.txt, sitemap, canonicals, redirecciones, códigos de respuesta y páginas que Google no está indexando. Si los buscadores no pueden leer una página, tampoco la puede usar la IA." },
      { titulo: "Rendimiento y experiencia", texto: "Mido Core Web Vitals en móvil y escritorio, el renderizado con JavaScript y los problemas de experiencia que afectan a los usuarios." },
      { titulo: "Arquitectura y enlaces internos", texto: "Analizo cómo se organizan los temas del sitio, qué páginas compiten por la misma búsqueda (canibalización) y si los enlaces internos llevan a las páginas que importan." },
      { titulo: "Contenido y entidades", texto: "Evalúo si cada página responde de forma directa la pregunta que ataca, si se nota quién la escribe y con qué experiencia, y si la marca y sus personas están definidas como entidades claras." },
      { titulo: "Datos estructurados", texto: "Valido el schema existente y propongo el que corresponde a cada tipo de página: organización, persona, servicio, artículo, producto, preguntas frecuentes o video." },
      { titulo: "Hallazgos priorizados", texto: "Entrego cada hallazgo con su impacto, su esfuerzo, la forma de corregirlo y quién debería hacerlo en tu equipo." },
    ],
    criterio:
      "Google ha dicho que no existen requisitos especiales para aparecer en los AI Overviews ni en AI Mode: las funciones de IA se apoyan en los mismos sistemas de rastreo, indexación y calidad de la búsqueda. Por eso mi auditoría parte por el SEO técnico de siempre y agrega lo que hace que un contenido sea elegible y citable: respuestas claras, autoría visible, entidades bien definidas y fuentes que hablen de tu marca. No prometo atajos como archivos especiales o marcado \"para IA\": Google ha aclarado que no los necesita.",
    preguntas: [
      { q: "¿La auditoría incluye la implementación?", a: "La auditoría entrega los hallazgos priorizados y la forma de corregirlos. La implementación se puede sumar en el plan de optimización." },
      { q: "¿Cuánto demora una auditoría?", a: "Depende del tamaño del sitio: no es lo mismo un sitio de servicios que un ecommerce con miles de URL. El plazo lo defino después de una primera revisión." },
      { q: "¿Auditas sitios hechos en WordPress, Shopify o Next.js?", a: "Sí. La auditoría se hace sobre lo que ven Google y los motores de IA, así que aplica a cualquier plataforma. Las recomendaciones se escriben para la plataforma que uses." },
    ],
  },
  {
    slug: "plan-de-optimizacion",
    nombre: "Plan de optimización",
    seoTitle: "Plan de optimización SEO y GEO",
    resumen:
      "Convierto el diagnóstico y la auditoría en una hoja de ruta con responsables, plazos e indicadores.",
    descripcion:
      "Un plan de trabajo que tu equipo puede ejecutar: qué corregir primero, qué contenidos crear o reescribir, cómo medir el avance en buscadores y en motores de IA, y cada cuánto revisar.",
    entregables: [
      "Hoja de ruta trimestral con prioridades",
      "Indicadores de SEO y de visibilidad en IA",
      "Responsables y plazos por iniciativa",
      "Acompañamiento en la ejecución, si lo necesitas",
    ],
    paraQuien: "Equipos de marketing que necesitan ordenar el trabajo y mostrar resultados.",
    pasos: [
      { titulo: "Ordeno las prioridades", texto: "Tomo los hallazgos del diagnóstico y la auditoría y los ordeno por impacto en el negocio, no por cantidad de errores." },
      { titulo: "Armo la hoja de ruta", texto: "Defino qué se hace cada mes del trimestre, quién lo hace y qué necesita: desarrollo, contenido, diseño o relaciones con medios." },
      { titulo: "Defino los indicadores", texto: "Separo indicadores de Google (impresiones, posiciones y clics), de YouTube (vistas desde búsqueda) y de IA (menciones y citas en el set de preguntas)." },
      { titulo: "Acompaño la ejecución", texto: "Si lo necesitas, reviso los avances con tu equipo cada mes, ajusto el plan y valido los cambios antes de publicarlos." },
    ],
    criterio:
      "Un informe con 200 errores no mueve a nadie. Un plan con diez iniciativas, responsables y fechas, sí. Por eso cada iniciativa del plan responde tres preguntas: qué problema resuelve, cómo vas a saber si funcionó y quién es el dueño.",
    preguntas: [
      { q: "¿Cómo se mide el avance en motores de IA?", a: "Defino un set fijo de preguntas de tu categoría y mido periódicamente en cuántas respuestas apareces y si te citan como fuente." },
      { q: "¿Puedo contratar el plan sin el diagnóstico?", a: "Sí, si ya tienes una auditoría o un diagnóstico reciente. En ese caso parto por revisar ese material y validar la línea base." },
    ],
  },
  {
    slug: "esquemas-de-contenido-citable",
    nombre: "Esquemas de contenido citable",
    seoTitle: "Arquitectura de contenido citable por la IA",
    resumen:
      "Diseño la estructura de contenidos que los motores de IA pueden entender, extraer y citar.",
    descripcion:
      "Defino los temas, las preguntas que cada página debe responder, el formato de las respuestas y los datos estructurados que las acompañan. Es la arquitectura de contenido pensada para buscadores y para modelos de lenguaje al mismo tiempo.",
    entregables: [
      "Arquitectura de temas (hubs y páginas de apoyo)",
      "Preguntas y respuestas objetivo por página",
      "Plantillas de contenido con estructura citable",
      "Schema recomendado por tipo de página",
    ],
    paraQuien: "Marcas que van a producir contenido y quieren que sirva para SEO y para IA desde el primer día.",
    pasos: [
      { titulo: "Mapa de temas", texto: "Agrupo las búsquedas y preguntas de tu categoría en temas, con una página pilar (hub) por tema y artículos de apoyo (spokes) para cada duda específica." },
      { titulo: "Pregunta y respuesta por página", texto: "Asigno a cada página la pregunta principal que responde y cómo debe responderla en las primeras líneas, para que sirva al usuario y sea fácil de citar." },
      { titulo: "Plantillas", texto: "Entrego plantillas por tipo de contenido: guías, comparativas, preguntas frecuentes, fichas de servicio y guiones de video." },
      { titulo: "Enlaces y schema", texto: "Defino cómo se enlazan las páginas entre sí y qué datos estructurados lleva cada plantilla." },
    ],
    criterio:
      "La IA cita a quien demuestra que sabe de un tema completo y responde con claridad. Eso se diseña antes de escribir: un mapa de temas evita tener cinco páginas peleando por la misma búsqueda y hace que cada pieza nueva sume autoridad al resto.",
    preguntas: [
      { q: "¿Qué hace que un contenido sea citable por la IA?", a: "Respuestas directas y verificables, entidades claras, datos propios, buena estructura y una fuente con autoridad en el tema." },
      { q: "¿Esto reemplaza mi calendario editorial?", a: "No, lo ordena. El calendario dice cuándo publicar; el esquema dice qué publicar, en qué orden y cómo se conecta con lo que ya tienes." },
    ],
  },
  {
    slug: "produccion-de-contenidos-geo",
    nombre: "Producción de contenidos GEO",
    seoTitle: "Producción de contenidos para GEO",
    resumen:
      "Creo videos, podcasts, notas y contenido para redes pensados para que la IA los encuentre y los cite.",
    descripcion:
      "Produzco contenidos con un solo objetivo: posicionar tu marca en buscadores y en las respuestas de la IA. Son independientes de los contenidos de awareness de tu marca. Escribo los guiones, dirijo la grabación y la edición, y publico en los formatos y canales donde los motores de IA buscan sus fuentes. Trabajo como una productora: con equipo audiovisual propio y, según el proyecto, sumo profesionales de comunicación social y producción audiovisual.",
    entregables: [
      "Guiones optimizados para GEO",
      "Videos optimizados para GEO",
      "Notas y artículos optimizados para GEO",
      "Podcast 100% optimizado para GEO",
      "Contenido para redes sociales enfocado en posicionamiento",
      "Seguimiento de citas en respuestas de IA",
    ],
    bloque: {
      titulo: "Cómo produzco",
      items: [
        "Guion y dirección de cada pieza a mi cargo",
        "Edición con apoyo de profesionales de comunicación social, según el proyecto",
        "Equipo propio de cámaras, micrófonos e iluminación",
        "Producción audiovisual de principio a fin: grabación, edición y publicación",
      ],
    },
    paraQuien:
      "Marcas que necesitan aparecer en las respuestas de la IA y no tienen un equipo de producción dedicado al posicionamiento.",
    pasos: [
      { titulo: "Guion con objetivo de búsqueda", texto: "Cada pieza parte de una pregunta real de tu categoría y de un guion que la responde en los primeros segundos o líneas." },
      { titulo: "Grabación y edición", texto: "Grabo con equipo propio de cámaras, micrófonos e iluminación. Según el proyecto, sumo profesionales de comunicación social en la edición, siempre con mi revisión final para que el contenido sea preciso y verificable." },
      { titulo: "Publicación optimizada", texto: "Publico con títulos, descripciones, capítulos, subtítulos y transcripciones pensados para que buscadores y motores de IA entiendan de qué trata cada pieza." },
      { titulo: "Un contenido, varios formatos", texto: "De un mismo tema saco el video largo, los cortos para redes, el episodio de podcast y la nota escrita para tu sitio, enlazados entre sí." },
      { titulo: "Seguimiento", texto: "Mido si las piezas aparecen en Google, en YouTube y en las respuestas de IA para las preguntas que atacan." },
    ],
    criterio:
      "Las funciones de IA de Google y otros asistentes también muestran videos e imágenes, no solo páginas web. Por eso produzco en los formatos donde los motores buscan sus fuentes y no solo artículos de blog. Así trabajo también mi propio contenido: cada nota del blog de Póngale SEO nace de un video.",
    preguntas: [
      { q: "¿En qué se diferencian de los contenidos de marca?", a: "Los contenidos de awareness buscan alcance y recordación. Los que produzco se diseñan para posicionar: responden preguntas concretas, tienen una estructura que la IA puede citar y se publican donde los motores de IA buscan sus fuentes." },
    ],
  },
];

export function getServicio(slug: string) {
  return servicios.find((s) => s.slug === slug);
}

export const faqs = [
  {
    q: "¿Por qué contratar un consultor de SEO y GEO si la IA hoy hace todo?",
    a: "Uso la IA todos los días para acelerar análisis, investigación y producción. Lo que no entrega es criterio: decidir qué sirve y qué no para tu negocio, entendiendo tus objetivos y a tus clientes. Además, la IA le da la misma respuesta a tu competencia, y para que te cite necesitas lo que ella no puede generar: experiencia real, datos propios y contenidos con autoridad. Yo pongo ese criterio, produzco los contenidos y me hago cargo de medir los resultados.",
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
    q: "¿También produces videos y podcasts?",
    a: "Sí. Además de la consultoría, produzco guiones, videos, podcasts, notas y contenido para redes optimizados para GEO, con equipo audiovisual propio y, según el proyecto, con apoyo de profesionales de comunicación social.",
  },
  {
    q: "¿Quién es Rafael Vásquez González?",
    a: "Rafael Vásquez González es el fundador de Póngale SEO y consultor en SEO y GEO en Chile. Tiene más de 15 años en marketing digital, SEO y growth, liderando equipos de medios, growth y SEO en la banca: Santander, BCI, BICE y Scotiabank. Es docente del módulo de SEO del Diplomado de Marketing Digital de la FEN, Universidad de Chile, y ha sido speaker en SEO Day, SEO Night, CRIC Chile y el Summit Duoc 2026. Es magíster en Procesamiento y Gestión de la Información de la PUC, licenciado en comunicación social y comunicador audiovisual, y dirigió el cortometraje de ficción Crecer (2009).",
  },
];
