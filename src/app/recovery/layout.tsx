import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laboratorio de Recuperación — Hacked Aging",
  description:
    "Sauna, exposición al frío, respiración y temporizadores de sesión guiados para optimizar HRV y recuperación después de los 40.",
  openGraph: {
    title: "Laboratorio de Recuperación — Hacked Aging",
    description:
      "Protocolos de contraste térmico y temporizadores interactivos basados en evidencia clínica.",
    url: "https://longevity.andresmorales.com.co/recovery",
  },
};

export default function RecoveryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
