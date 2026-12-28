import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { WebVitals } from "@/components/web-vitals";
import { ToastProvider } from "@/components/ui/toast";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { ErrorBoundary } from "@/components/auth/ErrorBoundary";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "300 600",
  style: "normal",
  variable: "--font-plus-jakarta",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Hacked Aging — Longevidad Basada en Ciencia para Mayores de 40",
  description:
    "Deja de adivinar y empieza a medir. Traducimos estudios revisados por pares de Medicina 3.0 en protocolos diarios para cuidar tus biomarcadores y envejecer con salud después de los 40.",
  keywords:
    "longevidad, evaluación de longevidad, salud mayores de 40, medicina 3.0, VO2max, HRV, fuerza muscular, sueño, Hacked Aging",
  authors: [{ name: "Andrés Morales", url: "https://linkedin.com/in/andresmoralesc1" }],
  creator: "Andrés Morales",
  publisher: "Hacked Aging",
  metadataBase: new URL("https://longevity.andresmorales.com.co"),
  openGraph: {
    title: "Hacked Aging — Longevidad Basada en Ciencia para Mayores de 40",
    description:
      "Traducimos la ciencia de Medicina 3.0 en protocolos claros para evaluar tus hábitos, priorizar tus 4 pilares y envejecer con salud.",
    url: "https://longevity.andresmorales.com.co",
    siteName: "Hacked Aging",
    images: [
      {
        url: "/images/pexels-longevity.jpg",
        width: 1200,
        height: 800,
        alt: "Hacked Aging — Optimización de Longevidad 40+",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hacked Aging — Longevidad Basada en Ciencia para 40+",
    description:
      "Protocolos de Medicina 3.0, evaluaciones gratuitas y laboratorio de recuperación para adultos mayores de 40.",
    images: ["/images/pexels-longevity.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#fdfbf9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased bg-[#fdfbf9] text-[#1c1917] selection:bg-rose-200 selection:text-[#1c1917]">
        <LanguageProvider>
          <AuthProvider>
            <ToastProvider>
              <WebVitals />
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-[#b42c3c] focus:text-white focus:rounded-full focus:text-sm focus:outline-none focus:ring-2 focus:ring-[#881337]"
              >
                Saltar al contenido principal
              </a>
              <div className="min-h-screen flex flex-col">
                <Navbar />
                <main id="main-content" className="flex-1" role="main">
                  <ErrorBoundary>{children}</ErrorBoundary>
                </main>
                <Footer />
              </div>
            </ToastProvider>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
