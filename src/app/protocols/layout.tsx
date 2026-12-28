import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Protocolos de Longevidad — Hacked Aging",
  description:
    "Protocolos diarios y semanales respaldados por ciencia para fuerza, Zona 2, VO2max, sueño profundo y salud metabólica en mayores de 40.",
  openGraph: {
    title: "Protocolos de Longevidad — Hacked Aging",
    description:
      "Protocolos prácticos de Medicina 3.0 listos para agregar a tus metas semanales.",
    url: "https://longevity.andresmorales.com.co/protocols",
  },
};

export default function ProtocolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
