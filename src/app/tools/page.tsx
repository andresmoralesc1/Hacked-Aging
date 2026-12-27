"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ExternalLink, TrendingUp, Shield, Zap, Activity } from "lucide-react";
import MedicalDisclaimer from "@/components/ui/medical-disclaimer";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LongevityCalculators } from "@/components/tools/LongevityCalculators";

interface ToolItem {
  id: string;
  category: string;
  title: string;
  benefit: string;
  evidenceGrade: string;
  note: string;
  citationLabel?: string;
  citationUrl?: string;
  icon: React.ReactNode;
  featured?: boolean;
}

export default function ToolsPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const tools: ToolItem[] = [
    {
      id: "1",
      category: isEn ? "Recovery" : "Recuperación",
      title: isEn
        ? "Heat therapy (traditional dry sauna)"
        : "Terapia térmica (sauna tradicional seca)",
      benefit: isEn
        ? "Cardiovascular conditioning and relaxation supported by long-term Finnish cohort data."
        : "Acondicionamiento cardiovascular y relajación respaldados por cohortes finlandesas a largo plazo.",
      evidenceGrade: isEn ? "Strong observational" : "Observacional sólida",
      note: isEn
        ? "The landmark KIHD cohort (2,315 men, 20.7-year follow-up) studied traditional dry saunas (80–100 °C). Infrared saunas share heat-stress mechanisms, though they lack mortality cohorts of comparable scale."
        : "La cohorte KIHD (2,315 hombres, 20.7 años) evaluó sauna seca tradicional (80–100 °C). Los saunas infrarrojos comparten parte del estímulo térmico, pero no cuentan aún con cohortes de mortalidad equivalentes.",
      citationLabel: "Laukkanen et al., JAMA Intern Med 2015 (PMID 25705824)",
      citationUrl: "https://pubmed.ncbi.nlm.nih.gov/25705824/",
      icon: <TrendingUp className="h-5 w-5 text-[#b42c3c]" />,
      featured: true,
    },
    {
      id: "2",
      category: isEn ? "Adjunctive recovery" : "Recuperación complementaria",
      title: isEn
        ? "PEMF mats (pulsed electromagnetic fields)"
        : "Colchonetas PEMF (campos electromagnéticos pulsados)",
      benefit: isEn
        ? "Short-term pain and stiffness relief reported in selected osteoarthritis studies."
        : "Alivio a corto plazo de dolor y rigidez reportado en ciertos estudios de osteoartritis.",
      evidenceGrade: isEn ? "Emerging evidence" : "Evidencia emergente",
      note: isEn
        ? "Commercial devices vary widely in frequency, waveform, and intensity. Treat as complementary rather than first-line care."
        : "Los equipos comerciales varían ampliamente en frecuencia, forma de onda e intensidad. Considéralo un complemento y nunca primera línea.",
      citationLabel: "Cianni et al., J Clin Med 2024 (PMID 38610722)",
      citationUrl: "https://pubmed.ncbi.nlm.nih.gov/38610722/",
      icon: <Zap className="h-5 w-5 text-[#9f1239]" />,
    },
    {
      id: "3",
      category: isEn ? "Monitoring" : "Monitoreo",
      title: isEn
        ? "Continuous glucose monitor (CGM)"
        : "Monitor continuo de glucosa (CGM)",
      benefit: isEn
        ? "Real-time educational feedback on glycemic variability alongside physician-ordered labs."
        : "Visibilidad educativa en tiempo real de la variabilidad glucémica junto a analíticas médicas.",
      evidenceGrade: isEn ? "Clinical reference (Rx in some regions)" : "Referencia clínica (receta según país)",
      note: isEn
        ? "Validated primarily for diabetes care; in healthy adults, interpret trends with a clinician rather than chasing flat-line perfection."
        : "Validado principalmente en manejo de diabetes; en personas sanas conviene interpretar tendencias con un profesional y no obsesionarse con cada pico.",
      icon: <Shield className="h-5 w-5 text-[#b42c3c]" />,
    },
    {
      id: "4",
      category: isEn ? "Photobiology" : "Fotobiología",
      title: isEn
        ? "Red & near-infrared light panels"
        : "Paneles de luz roja e infrarroja cercana",
      benefit: isEn
        ? "Supports mitochondrial Complex IV signaling when wavelength and irradiance match studied ranges."
        : "Apoya la señalización del Complejo IV mitocondrial cuando longitud de onda e irradiancia coinciden con rangos estudiados.",
      evidenceGrade: isEn ? "Mechanistic evidence" : "Evidencia mecanística",
      note: isEn
        ? "Not all home panels publish verified irradiance at working distance; prioritize transparent spectral specs."
        : "No todos los paneles domésticos publican irradiancia verificada a distancia real; prioriza especificaciones técnicas transparentes.",
      citationLabel: "Hamblin M.R., Photochem Photobiol 2018 (PMID 29164625)",
      citationUrl: "https://pubmed.ncbi.nlm.nih.gov/29164625/",
      icon: <BookOpen className="h-5 w-5 text-[#9f1239]" />,
    },
    {
      id: "5",
      category: isEn ? "Supplementation" : "Suplementación",
      title: isEn ? "Creatine monohydrate & NAD+ context" : "Creatina monohidrato y contexto NAD+",
      benefit: isEn
        ? "Educational overview separating well-studied fundamentals from emerging longevity supplements."
        : "Panorama educativo que separa los básicos bien estudiados de los suplementos emergentes de longevidad.",
      evidenceGrade: isEn ? "Mixed (ask your clinician)" : "Mixta (consulta a tu médico)",
      note: isEn
        ? "Discuss dosing and kidney/medication interactions with your physician. Remember: training, protein, and sleep drive far larger effect sizes than supplements."
        : "Consulta dosis e interacciones con tu médico. Recuerda: entrenamiento, proteína y sueño generan efectos mucho mayores que cualquier suplemento.",
      icon: <Activity className="h-5 w-5 text-[#b42c3c]" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <div className="py-24 md:py-28 border-b border-stone-200 bg-gradient-to-b from-rose-50/40 to-[#fdfbf9]">
        <div className="container mx-auto px-4 md:px-6 mt-4">
          <div className="text-center space-y-4">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239]">
              {isEn ? "Evidence-graded directory" : "Guía clasificada por evidencia"}
            </p>
            <h1 className="text-4xl font-light tracking-[-0.03em] sm:text-5xl">
              {isEn ? "The longevity " : "El laboratorio de "}
              <span className="headline-brand-gradient font-normal">
                {isEn ? "reference lab" : "longevidad"}
              </span>
            </h1>
            <p className="text-lg text-[#57534e] max-w-3xl mx-auto">
              {isEn
                ? "We evaluate each category by its real level of published scientific evidence — with editorial transparency, explicit evidence grades, and zero paid placements."
                : "Evaluamos cada categoría según el nivel real de evidencia científica publicada —con transparencia editorial, grado de evidencia explícito y sin patrocinios pagos."}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto py-14 px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <LongevityCalculators />

          {tools
            .filter((tool) => tool.featured)
            .map((tool) => (
              <Card
                key={tool.id}
                className="border border-stone-200 bg-gradient-to-r from-rose-50/60 to-white shadow-sm"
              >
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-[#9f1239]">
                        {tool.category} · {isEn ? "Reference modality" : "Modalidad de referencia"}
                      </div>
                      <CardTitle className="text-2xl font-medium text-[#1c1917]">
                        {tool.title}
                      </CardTitle>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <div className="inline-block rounded-full border border-rose-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#9f1239]">
                        {tool.evidenceGrade}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-base text-[#44403c] leading-relaxed">
                    <span className="font-semibold text-[#1c1917]">
                      {isEn ? "Primary focus: " : "Enfoque principal: "}
                    </span>
                    {tool.benefit}
                  </p>

                  <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-2.5">
                    <h4 className="font-semibold text-sm flex items-center gap-2 text-[#1c1917]">
                      {tool.icon}
                      {isEn ? "Scientific context & caveats" : "Contexto científico y matices"}
                    </h4>
                    <p className="text-sm text-[#57534e] leading-relaxed">{tool.note}</p>
                    {tool.citationUrl && tool.citationLabel && (
                      <a
                        href={tool.citationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f1239] hover:underline pt-1"
                      >
                        <span>{tool.citationLabel}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link href="/assessment" className="flex-1">
                      <Button size="lg" className="w-full rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white hover:opacity-95">
                        {isEn
                          ? "Prioritize your fundamentals first"
                          : "Prioriza primero tus fundamentos"}
                      </Button>
                    </Link>
                    <Link href="/research">
                      <Button variant="outline" size="lg" className="rounded-full border-stone-300 text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239]">
                        {isEn ? "Browse all PubMed sources" : "Ver todas las fuentes en PubMed"}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}

          <div className="space-y-6">
            <h2 className="text-2xl font-light tracking-[-0.02em] text-center text-[#1c1917]">
              {isEn ? "Other evaluated categories" : "Otras categorías evaluadas"}
            </h2>

            <div className="grid gap-6 md:grid-cols-2">
              {tools
                .filter((tool) => !tool.featured)
                .map((tool) => (
                  <Card
                    key={tool.id}
                    className="border border-stone-200 bg-white hover:shadow-md transition-shadow duration-300 flex flex-col"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <p className="text-xs font-semibold text-[#9f1239]">{tool.category}</p>
                          <CardTitle className="text-lg font-medium leading-tight text-[#1c1917]">
                            {tool.title}
                          </CardTitle>
                        </div>
                        <div className="p-2 rounded-lg bg-rose-50/70 shrink-0">{tool.icon}</div>
                      </div>
                      <p className="text-xs font-medium text-[#57534e] pt-1">
                        {isEn ? "Evidence grade: " : "Nivel de evidencia: "}
                        <span className="text-[#9f1239] font-semibold">{tool.evidenceGrade}</span>
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-3">
                        <p className="text-sm text-[#44403c] leading-relaxed">{tool.benefit}</p>
                        <p className="text-xs text-[#57534e] leading-relaxed bg-rose-50/40 border border-stone-200/80 rounded-lg p-3">
                          {tool.note}
                        </p>
                        {tool.citationUrl && tool.citationLabel && (
                          <a
                            href={tool.citationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f1239] hover:underline"
                          >
                            <span>{tool.citationLabel}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Link href="/assessment" className="flex-1">
                          <Button size="sm" variant="outline" className="w-full rounded-full border-stone-300 text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239]">
                            {isEn ? "Assess habits" : "Evaluar hábitos"}
                          </Button>
                        </Link>
                        <Link href="/protocols">
                          <Button size="sm" className="rounded-full bg-[#1c1917] text-white hover:bg-[#9f1239]">
                            {isEn ? "Protocols" : "Protocolos"}
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-stone-200 py-12">
        <div className="container mx-auto px-4 md:px-6 space-y-8">
          <Card className="max-w-4xl mx-auto border border-stone-200 bg-[#fdfbf9]">
            <CardHeader className="text-center">
              <CardTitle className="text-xl font-medium text-[#1c1917]">
                {isEn ? "Editorial independence" : "Independencia editorial"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-3 text-sm text-[#57534e] leading-relaxed">
              <p>
                {isEn
                  ? "This directory contains no sponsored rankings or fabricated product scores. Its purpose is educational: helping you compare hardware and supplements against the actual strength of published research."
                  : "Este directorio no incluye rankings patrocinados ni puntuaciones ficticias. Su propósito es educativo: ayudarte a contrastar equipos y suplementos frente al peso real de la evidencia publicada."}
              </p>
              <p className="text-xs font-semibold text-[#9f1239] pt-1">
                {isEn
                  ? "No paid placements · Evidence graded · Fundamentals first"
                  : "Sin patrocinios pagos · Evidencia graduada · Fundamentos primero"}
              </p>
            </CardContent>
          </Card>

          <MedicalDisclaimer />
        </div>
      </div>
    </div>
  );
}