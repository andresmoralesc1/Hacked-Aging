"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, ArrowRight, ExternalLink, Shield } from "lucide-react";
import MedicalDisclaimer from "@/components/ui/medical-disclaimer";
import Image from "next/image";
import Link from "next/link";
import { SCIENTIFIC_STUDIES } from "@/data/evidence";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const BRIEF_IMAGES: Record<string, string> = {
  "crf-mortality": "/images/protocols-medical.jpg",
  "strength-mortality": "/images/pillars-strength.jpg",
  "sauna-cvd": "/images/recovery-therapy.jpg",
  "central-fat-mortality": "/images/hormones-balance.jpg",
  "sleep-mortality": "/images/research-lab.jpg",
  "hrv-mortality": "/images/recovery-therapy.jpg",
};

const COPY = {
  es: {
    eyebrow: "Lecturas basadas en evidencia",
    title1: "Resúmenes de",
    title2: "estudios reales",
    sub: "Traducimos hallazgos revisados por pares de PubMed a explicaciones claras y directas, siempre enlazadas a la fuente primaria.",
    meta1: "Fuentes verificadas en PubMed",
    meta2: "Resúmenes claros en 3 min",
    readStudy: "Abrir estudio en PubMed",
    ctaTitle: "Explora la biblioteca completa de fuentes",
    ctaSub: "Consulta todos los estudios revisados por pares que respaldan nuestros pilares y protocolos.",
    ctaPrimary: "Ver biblioteca científica",
    ctaSecondary: "Hacer evaluación gratis",
  },
  en: {
    eyebrow: "Evidence-based reading",
    title1: "Real study",
    title2: "briefings",
    sub: "We translate peer-reviewed PubMed findings into clear, direct briefings linked straight to the primary source.",
    meta1: "Verified PubMed sources",
    meta2: "3-minute clear summaries",
    readStudy: "Open study on PubMed",
    ctaTitle: "Explore the full sources library",
    ctaSub: "Browse every peer-reviewed study supporting our pillars and protocols.",
    ctaPrimary: "View science library",
    ctaSecondary: "Take free assessment",
  },
} as const;

export default function BlogPage() {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const articles = SCIENTIFIC_STUDIES.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-5 max-w-4xl mx-auto mt-4">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239]">
              {t.eyebrow}
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-[-0.03em]">
              {t.title1}{" "}
              <span className="headline-brand-gradient font-normal">{t.title2}</span>
            </h1>
            <p className="text-lg md:text-xl text-[#57534e] max-w-3xl mx-auto leading-relaxed">
              {t.sub}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[#57534e] pt-1">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#9f1239]">
                <Shield className="h-4 w-4" />
                {t.meta1}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#b42c3c]" />
                {t.meta2}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((study) => (
              <Card
                key={study.id}
                className="group overflow-hidden border border-stone-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={BRIEF_IMAGES[study.id] ?? "/images/research-lab.jpg"}
                    alt={study.title[lang]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-stone-950/15 to-transparent" />
                  <span className="absolute top-4 left-4 text-xs font-semibold text-white">
                    {study.category[lang]}
                  </span>
                  <span className="absolute bottom-4 left-4 text-xs font-medium text-white tabular-nums">
                    {study.journal} · {study.year}
                  </span>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between text-xs text-[#57534e] mb-2">
                    <span>{study.authors}</span>
                    <span className="tabular-nums">PMID {study.pmid}</span>
                  </div>
                  <CardTitle className="text-lg font-medium leading-snug text-[#1c1917] group-hover:text-[#9f1239] transition-colors">
                    {study.title[lang]}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-[#44403c] leading-relaxed">{study.summary[lang]}</p>

                  <div className="flex items-center justify-between text-xs border-t border-stone-200 pt-3">
                    <span className="font-semibold text-[#1c1917] tabular-nums">{study.stat}</span>
                    <a
                      href={study.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#9f1239] hover:underline"
                    >
                      <span>{t.readStudy}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-stone-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-[#1c1917]">
              {t.ctaTitle}
            </h2>
            <p className="text-base text-[#57534e]">{t.ctaSub}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/research">
                <Button size="lg" className="rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white px-8 hover:opacity-95">
                  <BookOpen className="h-4 w-4 mr-2" />
                  {t.ctaPrimary}
                </Button>
              </Link>
              <Link href="/assessment">
                <Button variant="outline" size="lg" className="rounded-full border-stone-300 text-[#1c1917] px-8 hover:border-[#b42c3c] hover:text-[#9f1239]">
                  {t.ctaSecondary}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <MedicalDisclaimer />
        </div>
      </section>
    </div>
  );
}