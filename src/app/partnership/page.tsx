import type { Metadata } from "next";
import PartnershipContent from "@/components/pages/PartnershipContent";

export const metadata: Metadata = {
  title: "Vacante abierta: Socio médico — Hacked Aging",
  description:
    "Buscamos un médico general (MD) para co-presentar contenido científico de longevidad en Hacked Aging. Remoto, baja carga horaria y soporte editorial completo.",
};

export default function PartnershipPage() {
  return <PartnershipContent />;
}
