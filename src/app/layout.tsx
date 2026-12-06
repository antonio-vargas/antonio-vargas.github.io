import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/MotionProvider";
import { RevealObserver } from "@/components/RevealObserver";
import { SpotlightEffect } from "@/components/SpotlightEffect";
import { themeInitScript } from "@/components/ThemeToggle";
import { site } from "@/data/portfolio";
import { BASE_PATH, SITE_URL } from "@/lib/utils";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "600"],
});

const title = `${site.name} — Full Stack Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}${BASE_PATH}/`),
  title: { default: title, template: `%s · ${site.shortName}` },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "./",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: "og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["og.png"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07080d" },
    { media: "(prefers-color-scheme: light)", color: "#f7f7fb" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`dark ${geist.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#contenido"
          className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-transform focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
          <div className="bg-grid absolute inset-0" />
          <div
            className="absolute inset-x-0 top-0 h-[720px] opacity-80"
            style={{
              background:
                "radial-gradient(ellipse 55% 60% at 50% -10%, color-mix(in oklab, var(--accent) 24%, transparent), color-mix(in oklab, var(--accent-2) 10%, transparent) 55%, transparent 80%)",
            }}
          />
        </div>
        <MotionProvider>{children}</MotionProvider>
        <SpotlightEffect />
        <RevealObserver />
      </body>
    </html>
  );
}
