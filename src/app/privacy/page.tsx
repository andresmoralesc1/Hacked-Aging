import type { Metadata } from "next";
import PrivacyContent from "@/components/pages/PrivacyContent";

export const metadata: Metadata = {
  title: "Política de privacidad | Hacked Aging",
  description:
    "Conoce cómo Hacked Aging recopila, utiliza y protege tu información personal.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}