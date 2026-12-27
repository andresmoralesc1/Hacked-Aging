import type { Metadata } from "next";
import TermsContent from "@/components/pages/TermsContent";

export const metadata: Metadata = {
  title: "Términos de servicio | Hacked Aging",
  description: "Consulta los términos y condiciones de uso de Hacked Aging.",
};

export default function TermsPage() {
  return <TermsContent />;
}