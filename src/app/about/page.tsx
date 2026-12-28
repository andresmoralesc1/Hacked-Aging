import type { Metadata } from "next";
import AboutContent from "@/components/pages/AboutContent";

export const metadata: Metadata = {
  title: "Nosotros - Hacked Aging",
  description:
    "Conoce al fundador de Hacked Aging: Andrés Morales, especialista en IA y automatización que traduce la Medicina 3.0 en protocolos diarios.",
  openGraph: {
    title: "Nosotros - Hacked Aging",
    description:
      "Andrés Morales (IA y Automatización) construye Hacked Aging junto a un socio médico. Conoce la misión y la vacante abierta.",
    url: "https://longevity.andresmorales.com.co/about",
  },
};

const schemaMarkup = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Hacked Aging",
  url: "https://longevity.andresmorales.com.co",
  founder: {
    "@type": "Person",
    name: "Andrés Morales",
    jobTitle: "Founder & AI/Automation Lead",
    sameAs: "https://linkedin.com/in/andresmoralesc1",
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <AboutContent />
    </>
  );
}
