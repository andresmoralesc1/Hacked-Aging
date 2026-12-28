import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calculadoras y Herramientas — Hacked Aging",
  description:
    "Calculadoras interactivas de proteína diaria, zonas de frecuencia cardíaca, VO2max y guía técnica de dispositivos para longevidad 40+.",
  openGraph: {
    title: "Calculadoras y Herramientas — Hacked Aging",
    description:
      "Herramientas basadas en evidencia para medir biomarcadores y elegir equipos con criterio científico.",
    url: "https://longevity.andresmorales.com.co/tools",
  },
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
