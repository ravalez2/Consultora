import { siInstagram, siSpotify, siTiktok, siYoutube } from "simple-icons";

// Íconos oficiales de cada plataforma (paquete simple-icons, licencia CC0).
// Van en un solo color (currentColor) para seguir la paleta del sitio.
const iconos = {
  Spotify: siSpotify,
  YouTube: siYoutube,
  Instagram: siInstagram,
  TikTok: siTiktok,
} as const;

export type Plataforma = keyof typeof iconos;

// Ícono genérico de documento para el blog (no es una marca).
export function IconoBlog({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6" />
    </svg>
  );
}

export function IconoCanal({ plataforma, className = "size-4" }: { plataforma: string; className?: string }) {
  const icono = iconos[plataforma as Plataforma];
  if (!icono) return null;
  // Decorativo: el nombre de la plataforma ya está escrito junto al ícono.
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d={icono.path} />
    </svg>
  );
}
