# Fábrica GEO

Sitio de Fábrica GEO, consultora de SEO, GEO y AEO. Hecho con Next.js 16 (App Router) y Tailwind CSS 4.

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Nombre, dominio, email | `src/lib/site.ts` |
| Servicios y preguntas frecuentes | `src/lib/servicios.ts` |
| Home | `src/app/page.tsx` |
| Nosotros | `src/app/nosotros/page.tsx` |
| Contacto y envío de correo | `src/app/contacto/` |
| Colores y tipografía | `src/app/globals.css` |

Incluye sitemap (`/sitemap.xml`), robots (`/robots.txt`, con los bots de IA permitidos), `/llms.txt`, imagen para redes y datos estructurados (ProfessionalService, Service, FAQPage, BreadcrumbList).

## Desarrollo local

```bash
npm install
npm run dev
```

## Despliegue en Hostinger (Business Web Hosting)

1. hPanel → **Sitios web** → **Agregar sitio web** → **Node.js web app** → **GitHub**, y elige el repo `consultora`, rama `main`.
2. Configuración de build: framework **Next.js**, Node **22**, build `npm run build`, start `npm start`.
3. En **Variables de entorno**, carga las de `.env.example` (dominio y SMTP del correo de Hostinger).
4. Cada push a `main` vuelve a desplegar el sitio.
