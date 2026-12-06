import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { canales, personaRef, site } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { servicios } from "@/lib/servicios";

// Schibsted Grotesk (licencia OFL), alojada en el propio sitio.
const schibsted = localFont({
  src: "../fonts/schibsted-grotesk-latin-wght-normal.woff2",
  variable: "--font-schibsted",
  weight: "400 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Consultora SEO, GEO y AEO en Chile`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name} | Consultora SEO, GEO y AEO en Chile`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const organizacion = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organizacion`,
  name: site.name,
  url: `${site.url}/`,
  founder: personaRef,
  logo: {
    "@type": "ImageObject",
    url: `${site.url}/img/logo-pongale-seo-cuadrado.png`,
    width: 600,
    height: 600,
  },
  image: `${site.url}/img/logo-pongale-seo-cuadrado.png`,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    url: `${site.url}/contacto/`,
    areaServed: "CL",
    availableLanguage: "es",
  },
  description: site.description,
  areaServed: { "@type": "Country", name: "Chile" },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "CL",
  },
  sameAs: canales.map((c) => c.url),
  knowsAbout: [
    "SEO",
    "Generative Engine Optimization (GEO)",
    "Answer Engine Optimization (AEO)",
    "Auditoría SEO",
    "Contenido citable por IA",
    "Datos estructurados",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios de posicionamiento en buscadores y motores de IA",
    itemListElement: servicios.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.nombre,
        url: `${site.url}/servicios/${s.slug}/`,
      },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" className={`${schibsted.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-tinta focus:px-3 focus:py-2 focus:text-papel"
        >
          Saltar al contenido
        </a>
        <JsonLd data={organizacion} />
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
