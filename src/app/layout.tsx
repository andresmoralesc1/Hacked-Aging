import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { WebVitals } from "@/components/web-vitals";
import { ToastProvider } from "@/components/ui/toast";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#10b981",
};

export const metadata: Metadata = {
  title: "Hacked Aging - Science-Backed Longevity for High-Performance 40+",
  description: "AI-powered longevity platform co-founded by Andrés Morales (AI & Automation Expert) and Dr. Talia Henkle (Johns Hopkins PhD, American Cancer Society). Translating Medicine 3.0 breakthroughs into accessible daily protocols.",
  keywords: "longevity, health over 40, medicine 3.0, biohacking, performance optimization, Johns Hopkins, AI automation, Dr. Talia Henkle, Andrés Morales",
  authors: [
    { name: "Andrés Morales", url: "https://linkedin.com/in/andresmoralesc1" },
    { name: "Dr. Talia Henkle, PhD", url: "https://linkedin.com/in/taliahenkle" }
  ],
  creator: "Andrés Morales & Dr. Talia Henkle",
  publisher: "Hacked Aging",
  metadataBase: new URL("https://hacked-aging.vercel.app"),
  openGraph: {
    title: "Hacked Aging - Science-Backed Longevity for High-Performance 40+",
    description: "AI-powered longevity platform co-founded by Andrés Morales and Dr. Talia Henkle (Johns Hopkins PhD, American Cancer Society). Translating Medicine 3.0 into accessible protocols.",
    url: "https://hacked-aging.vercel.app",
    siteName: "Hacked Aging",
    images: [
      {
        url: "/images/pexels-longevity.jpg",
        width: 1200,
        height: 800,
        alt: "Hacked Aging - Expert Longevity Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hacked Aging - Science-Backed Longevity",
    description: "AI-powered platform by Andrés Morales & Dr. Talia Henkle. Translating Medicine 3.0 into accessible protocols.",
    images: ["/images/pexels-longevity.jpg"],
    creator: "@hackedaging",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="prefetch" href="/assessment" />
        <link rel="prefetch" href="/protocols" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ToastProvider>
          <WebVitals />
          {/* Skip to main content link for accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            Ir al contenido principal
          </a>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main id="main-content" className="flex-1" role="main">
              {children}
            </main>
            <Footer />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
