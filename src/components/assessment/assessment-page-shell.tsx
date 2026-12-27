"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface LocalizedText {
  es: string;
  en: string;
}

interface AssessmentPageShellProps {
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  children: ReactNode;
}

export default function AssessmentPageShell({
  eyebrow,
  title,
  description,
  children,
}: AssessmentPageShellProps) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917] pt-24 md:pt-28 pb-16 md:pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
        <Link
          href="/assessment"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#57534e] hover:text-[#9f1239] transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          {isEn ? "Back to assessments" : "Volver a evaluaciones"}
        </Link>

        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b42c3c] mb-3">
            {eyebrow[lang]}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1c1917] mb-4">
            {title[lang]}
          </h1>
          <p className="text-lg text-[#57534e] max-w-2xl mx-auto leading-relaxed">
            {description[lang]}
          </p>
        </div>

        {children}
      </div>
    </div>
  );
}
