import type { Metadata } from "next";
import ContactContent from "@/components/pages/ContactContent";

export const metadata: Metadata = {
  title: "Contacto | Hacked Aging",
  description:
    "Ponte en contacto con el equipo de Hacked Aging. Respondemos tus preguntas sobre longevidad y Medicina 3.0.",
};

export default function ContactPage() {
  return <ContactContent />;
}