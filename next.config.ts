import type { NextConfig } from "next";

/**
 * GitHub Pages sirve archivos estáticos, así que exportamos todo a `out/`.
 * NEXT_PUBLIC_BASE_PATH: "/portfolio" si el repo NO es <usuario>.github.io; vacío si lo es.
 */
const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";
const basePath = rawBasePath && rawBasePath !== "/" ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  env: {
    // Normalizado para que el cliente use exactamente el mismo valor.
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
