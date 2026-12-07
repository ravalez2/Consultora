import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Igual que WordPress: todas las URLs terminan en "/"
  trailingSlash: true,
  // URLs del WordPress anterior que cambian de nombre (301 permanentes)
  async redirects() {
    return [
      // www.pongaleseo.cl → pongaleseo.cl (301) para archivos (robots, sitemap, imágenes).
      // Las páginas las redirige src/proxy.ts.
      {
        source: "/:path(.*\\..*)",
        has: [{ type: "host", value: "www.pongaleseo.cl" }],
        destination: "https://pongaleseo.cl/:path",
        statusCode: 301,
      },
      { source: "/contact", destination: "/contacto/", statusCode: 301 },
      { source: "/about", destination: "/nosotros/", statusCode: 301 },
      { source: "/home", destination: "/", statusCode: 301 },
      { source: "/category/:path*", destination: "/blog/", statusCode: 301 },
      { source: "/author/:path*", destination: "/nosotros/", statusCode: 301 },
      { source: "/feed", destination: "/blog/", statusCode: 301 },
      // Artículo "Qué es GEO" (2025) eliminado: lo reemplaza la guía de AI Overviews.
      {
        source: "/que-es-el-generative-engine-optimization-geo-importa-tanto-como-el-seo",
        destination: "/como-aparecer-en-el-resumen-con-ia-de-google/",
        statusCode: 301,
      },
      // "El SEO no murió" se fusionó con Search Everywhere Optimization.
      {
        source: "/el-seo-no-murio-se-transformo-en-la-era-de-la-inteligencia-artificial",
        destination: "/seo-search-everywhere-optimization-estar-presente-donde-los-usuarios-buscan/",
        statusCode: 301,
      },
      { source: "/consultor-seo", destination: "/consultoria-en-seo/", statusCode: 301 },
      { source: "/servicios/produccion-de-contenido-citable", destination: "/servicios/produccion-de-contenidos-geo/", statusCode: 301 },
      { source: "/wp-content/uploads/:year/:month/:file", destination: "/blog/img/:file", statusCode: 301 },
    ];
  },
  partialPrefetching: true,
  // El servidor de build de Hostinger bloquea conexiones locales: los loaders corren en hilos.
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
