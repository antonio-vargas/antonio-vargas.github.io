/** Une clases condicionales sin dependencias extra. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** basePath normalizado ("" o "/repo"), inyectado en build desde next.config.ts. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Devuelve la ruta de un archivo de /public con el basePath delante.
 * Úsalo en <img src>, <source>, enlaces a PDFs, etc. (next/link ya lo hace solo).
 *   asset("/images/foto.webp") -> "/portfolio/images/foto.webp"
 */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

/** URL absoluta del sitio (para Open Graph y canonical). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://antonio-vargas.github.io").replace(/\/+$/, "");
