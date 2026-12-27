"use client";

import { AlertTriangle, Heart, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const COPY = {
  es: {
    heading: "Aviso médico importante",
    p1Start: "Esta información tiene ",
    p1Bold1: "fines exclusivamente educativos",
    p1Mid: " y ",
    p1Bold2: "no constituye consejo médico",
    p1End: ", diagnóstico ni tratamiento.",
    p2: "Consulta siempre a un profesional de la salud antes de iniciar cualquier protocolo, suplemento o programa de ejercicio. Los resultados individuales pueden variar.",
    commitLabel: "Nuestro compromiso:",
    commitText:
      "Todo el contenido se basa en investigación revisada por pares y prioriza tu seguridad con supervisión médica.",
    emergencyLabel: "¿Emergencia médica?",
    emergencyText: "Llama al servicio de emergencias local",
    cta: "Contactar soporte",
  },
  en: {
    heading: "Important medical notice",
    p1Start: "This information is for ",
    p1Bold1: "educational purposes only",
    p1Mid: " and ",
    p1Bold2: "does not constitute medical advice",
    p1End: ", diagnosis, or treatment.",
    p2: "Always consult a qualified healthcare professional before starting any protocol, supplement, or exercise program. Individual results may vary.",
    commitLabel: "Our commitment:",
    commitText:
      "All content is grounded in peer-reviewed research and prioritizes your safety under medical supervision.",
    emergencyLabel: "Medical emergency?",
    emergencyText: "Call your local emergency services",
    cta: "Contact support",
  },
} as const;

export default function MedicalDisclaimer() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <div className="bg-rose-50/50 border border-stone-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 mt-0.5">
          <div className="p-2 bg-rose-100 rounded-xl">
            <AlertTriangle className="h-5 w-5 text-[#9f1239]" />
          </div>
        </div>
        <div className="space-y-2 flex-1">
          <h3 className="text-base font-semibold text-[#1c1917]">{t.heading}</h3>
          <div className="text-sm text-[#44403c] leading-relaxed space-y-1.5">
            <p>
              {t.p1Start}
              <strong>{t.p1Bold1}</strong>
              {t.p1Mid}
              <strong>{t.p1Bold2}</strong>
              {t.p1End}
            </p>
            <p>{t.p2}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-stone-200 space-y-3">
        <div className="flex items-start gap-2 text-xs text-[#57534e]">
          <Heart className="h-4 w-4 text-[#b42c3c] flex-shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#1c1917]">{t.commitLabel}</strong> {t.commitText}
          </p>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3 pt-1">
          <div className="flex items-center gap-2 text-xs text-[#57534e]">
            <Phone className="h-3.5 w-3.5 text-[#9f1239]" />
            <span className="font-semibold text-[#1c1917]">{t.emergencyLabel}</span>
            <span>{t.emergencyText}</span>
          </div>
          <Link href="/contact">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-stone-300 text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239]"
            >
              {t.cta}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}