import type { Metadata } from "next";
import { Suspense } from "react";
import { Fraunces, Outfit } from "next/font/google";
import { CookieBanner } from "@/components/cookie-banner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { VisitTracker } from "@/components/visit-tracker";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: {
    default: "LATAM Perú | Rutas, destinos y vuelos desde Lima",
    template: "%s | LATAM Perú",
  },
  description:
    "Consulta rutas nacionales e internacionales de LATAM desde Perú, con fotos de destinos, aeropuertos, duración de vuelo y datos para planificar tu viaje.",
  applicationName: "LATAM Perú",
  keywords: [
    "LATAM Perú",
    "vuelos desde Lima",
    "rutas LATAM",
    "vuelos a Cusco",
    "Aeropuerto Jorge Chávez",
  ],
  openGraph: {
    title: "LATAM Perú | Rutas y vuelos desde Lima",
    description:
      "Destinos, fotos e información de vuelos nacionales e internacionales desde el Perú.",
    locale: "es_PE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <VisitTracker />
        </Suspense>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <CookieBanner />
      </body>
    </html>
  );
}
