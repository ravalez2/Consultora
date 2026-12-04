import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Igual que WordPress: todas las URLs terminan en "/"
  trailingSlash: true,
  // URLs del WordPress anterior que cambian de nombre (301 permanentes)
  async redirects() {
    return [
      { source: "/contact", destination: "/contacto/", statusCode: 301 },
      { source: "/about", destination: "/nosotros/", statusCode: 301 },
      { source: "/consultoria-en-seo", destination: "/servicios/", statusCode: 301 },
      { source: "/home", destination: "/", statusCode: 301 },
      { source: "/category/:path*", destination: "/blog/", statusCode: 301 },
      { source: "/author/:path*", destination: "/nosotros/", statusCode: 301 },
      { source: "/feed", destination: "/blog/", statusCode: 301 },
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
