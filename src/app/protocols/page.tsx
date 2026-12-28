"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Calendar, Target, Zap, CheckCircle, Play, Clock, ExternalLink, BookOpen } from "lucide-react";
import MedicalDisclaimer from "@/components/ui/medical-disclaimer";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { AddToGoalsButton } from "@/components/dashboard/AddToGoalsButton";
import type { PillarId } from "@/lib/db-types";

type CategoryId = "all" | "cardio" | "strength" | "recovery" | "metabolism";

const CATEGORY_TO_PILLAR: Record<Exclude<CategoryId, "all">, PillarId> = {
  cardio: "cardio",
  strength: "strength",
  recovery: "sleep",
  metabolism: "metabolism",
};

const CATEGORY_IDS: readonly CategoryId[] = ["all", "cardio", "strength", "recovery", "metabolism"];

export default function ProtocolsPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");

  const categoryLabels: Record<CategoryId, string> = {
    all: isEn ? "All" : "Todos",
    cardio: isEn ? "Cardio" : "Cardio",
    strength: isEn ? "Strength" : "Fuerza",
    recovery: isEn ? "Recovery" : "Recuperación",
    metabolism: isEn ? "Metabolism" : "Metabolismo",
  };

  const protocols = [
    {
      id: 1,
      icon: <Activity className="h-5 w-5 text-[#b42c3c]" />,
      title: isEn ? "Aerobic cardiovascular base (Zone 2)" : "Base cardiovascular aeróbica (Zona 2)",
      description: isEn
        ? "Progressive 8-week guide to build sustainable aerobic capacity and improve cardiorespiratory efficiency."
        : "Guía progresiva de 8 semanas para construir capacidad aeróbica sostenible y mejorar tu eficiencia cardiorrespiratoria.",
      image: "/images/protocols-medical.jpg",
      duration: isEn ? "8 weeks" : "8 semanas",
      level: isEn ? "Foundational" : "Fundamental",
      categoryId: "cardio" as CategoryId,
      equipment: isEn
        ? ["Brisk walking / cycling", "Optional heart-rate strap"]
        : ["Caminata rápida / bicicleta", "Monitor de pulso opcional"],
      frequency: isEn ? "3–5 days/week" : "3–5 días/semana",
      benefits: isEn
        ? ["Aerobic capacity", "Endurance", "Recovery", "Vascular health"]
        : ["Capacidad aeróbica", "Resistencia", "Recuperación", "Salud vascular"],
      evidenceLabel: "Mandsager et al., JAMA Netw Open 2018 (PMID 30646252)",
      evidenceNote: isEn
        ? "Higher cardiorespiratory fitness associates with lower mortality across 122,007 adults."
        : "Mayor aptitud cardiorrespiratoria se asocia con menor mortalidad en 122,007 adultos.",
      evidenceUrl: "https://pubmed.ncbi.nlm.nih.gov/30646252/",
    },
    {
      id: 2,
      icon: <Target className="h-5 w-5 text-[#9f1239]" />,
      title: isEn ? "Strength building 40+" : "Construcción de fuerza 40+",
      description: isEn
        ? "Progressive resistance training designed to preserve muscle mass, joint stability, and functional autonomy."
        : "Entrenamiento de resistencia progresivo orientado a preservar masa muscular, estabilidad y autonomía funcional.",
      image: "/images/pillars-strength.jpg",
      duration: isEn ? "12 weeks" : "12 semanas",
      level: isEn ? "Intermediate" : "Intermedio",
      categoryId: "strength" as CategoryId,
      equipment: isEn
        ? ["Dumbbells / barbells", "Resistance bands", "Bodyweight"]
        : ["Mancuernas / barras", "Bandas de resistencia", "Peso corporal"],
      frequency: isEn ? "2–4 days/week" : "2–4 días/semana",
      benefits: isEn
        ? ["Muscle mass", "Functional strength", "Bone density", "Mobility"]
        : ["Masa muscular", "Fuerza funcional", "Densidad ósea", "Movilidad"],
      evidenceLabel: "Momma et al., Br J Sports Med 2022 (PMID 35228201)",
      evidenceNote: isEn
        ? "30–60 min/week associates with 10–17% lower risk of all-cause mortality and diabetes."
        : "30–60 min/sem se asocian con 10–17% menor riesgo de mortalidad y diabetes.",
      evidenceUrl: "https://pubmed.ncbi.nlm.nih.gov/35228201/",
    },
    {
      id: 3,
      icon: <Calendar className="h-5 w-5 text-[#b42c3c]" />,
      title: isEn ? "Sleep hygiene & consistency" : "Higiene y consistencia del sueño",
      description: isEn
        ? "6-week daily structure focused on morning light, regular bedtimes, and a stable 7–8 hour sleep window."
        : "Estructura diaria de 6 semanas enfocada en luz matutina, horario regular y una ventana nocturna estable de 7–8 horas.",
      image: "/images/recovery-therapy.jpg",
      duration: isEn ? "6 weeks" : "6 semanas",
      level: isEn ? "All levels" : "Todos los niveles",
      categoryId: "recovery" as CategoryId,
      equipment: isEn
        ? ["Routine alarm", "Cool, dark bedroom"]
        : ["Alarma de rutina", "Entorno fresco y oscuro"],
      frequency: isEn ? "Daily" : "Diario",
      benefits: isEn
        ? ["Circadian regularity", "Recovery", "Daytime energy", "Focus"]
        : ["Regularidad circadiana", "Recuperación", "Energía diurna", "Foco"],
      evidenceLabel: "Cappuccio et al., Sleep 2010 (PMID 20469800)",
      evidenceNote: isEn
        ? "Meta-analysis of >1.3M adults: <6 h or >9 h sleep associates with higher relative risk."
        : "Meta-análisis de >1.3M personas: <6 h o >9 h se asocian con mayor riesgo relativo.",
      evidenceUrl: "https://pubmed.ncbi.nlm.nih.gov/20469800/",
    },
    {
      id: 4,
      icon: <Zap className="h-5 w-5 text-[#9f1239]" />,
      title: isEn ? "Metabolic & waist tracking" : "Seguimiento metabólico y cintura",
      description: isEn
        ? "30-day habit plan to log central measurements, prioritize protein and fiber, and prepare questions for your physician."
        : "Plan de hábitos de 30 días para registrar medidas centrales, alimentación basada en proteína y fibra, y preparar preguntas para tu médico.",
      image: "/images/hormones-balance.jpg",
      duration: isEn ? "30 days" : "30 días",
      level: isEn ? "Intermediate" : "Intermedio",
      categoryId: "metabolism" as CategoryId,
      equipment: isEn
        ? ["Measuring tape", "Suggested medical blood panel"]
        : ["Cinta métrica", "Analítica médica sugerida"],
      frequency: isEn ? "Daily" : "Diario",
      benefits: isEn
        ? ["Waist tracking", "Steady energy", "Data clarity"]
        : ["Control de cintura", "Estabilidad energética", "Claridad de datos"],
      evidenceLabel: "Jayedi et al., BMJ 2020 (PMID 32967840)",
      evidenceNote: isEn
        ? "72 cohorts: central adiposity associates with mortality even after adjusting for BMI."
        : "72 cohortes: la adiposidad central se asocia con mortalidad incluso ajustando por IMC.",
      evidenceUrl: "https://pubmed.ncbi.nlm.nih.gov/32967840/",
    },
  ];

  const filtered =
    selectedCategory === "all"
      ? protocols
      : protocols.filter((p) => p.categoryId === selectedCategory);

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-5 max-w-4xl mx-auto mt-4">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239]">
              {isEn ? "Educational protocols" : "Protocolos educativos"}
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-[-0.03em]">
              {isEn ? "Practical guides for " : "Guías prácticas de "}
              <span className="headline-brand-gradient font-normal">
                {isEn ? "Medicine 3.0" : "Medicina 3.0"}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-[#57534e] max-w-3xl mx-auto leading-relaxed">
              {isEn
                ? "Simple frameworks aligned with peer-reviewed literature — practical, measurable, and directly linked to PubMed."
                : "Estructuras simples alineadas con la literatura revisada por pares —prácticas, medibles y enlazadas directamente a PubMed."}
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-[#57534e]">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-[#b42c3c]" />
                {isEn ? "Verifiable PubMed references" : "Referencias verificables en PubMed"}
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#b42c3c]" />
                {isEn ? "4 foundational guides" : "4 guías fundamentales"}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORY_IDS.map((categoryId) => {
              const count =
                categoryId === "all"
                  ? protocols.length
                  : protocols.filter((p) => p.categoryId === categoryId).length;
              const active = selectedCategory === categoryId;
              return (
                <button
                  key={categoryId}
                  type="button"
                  onClick={() => setSelectedCategory(categoryId)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white"
                      : "bg-white border border-stone-200 text-[#44403c] hover:border-[#b42c3c] hover:text-[#9f1239]"
                  }`}
                >
                  {categoryLabels[categoryId]} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {filtered.map((protocol) => (
              <Card
                key={protocol.id}
                className="group overflow-hidden border border-stone-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={protocol.image}
                    alt={protocol.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent" />
                  <div className="absolute top-4 left-4 text-xs font-semibold text-white">
                    {protocol.level} · {categoryLabels[protocol.categoryId]}
                  </div>
                  <div className="absolute bottom-4 left-4 p-2.5 bg-white/95 rounded-xl shadow-sm">
                    {protocol.icon}
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-xl font-medium text-[#1c1917]">
                    {protocol.title}
                  </CardTitle>
                  <p className="text-sm text-[#44403c] leading-relaxed">{protocol.description}</p>
                  <div className="flex items-center gap-4 text-xs text-[#57534e] pt-2">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#b42c3c]" />
                      {protocol.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Target className="h-3.5 w-3.5 text-[#b42c3c]" />
                      {protocol.frequency}
                    </span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="text-xs text-[#57534e]">
                    <span className="font-semibold text-[#1c1917]">
                      {isEn ? "Equipment: " : "Equipo: "}
                    </span>
                    {protocol.equipment.join(" · ")}
                  </div>

                  <div className="text-xs text-[#57534e]">
                    <span className="font-semibold text-[#1c1917]">
                      {isEn ? "Focus: " : "Enfoque: "}
                    </span>
                    {protocol.benefits.join(" · ")}
                  </div>

                  <div className="bg-rose-50/50 border border-stone-200 rounded-xl p-3.5 space-y-1.5">
                    <p className="text-xs text-[#44403c]">{protocol.evidenceNote}</p>
                    <a
                      href={protocol.evidenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#9f1239] hover:underline"
                    >
                      <span>{protocol.evidenceLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <AddToGoalsButton
                      title={protocol.title}
                      pillar={CATEGORY_TO_PILLAR[protocol.categoryId as Exclude<CategoryId, "all">]}
                      targetPerWeek={protocol.categoryId === "recovery" || protocol.categoryId === "metabolism" ? 5 : 3}
                      size="md"
                      variant="outline"
                      className="flex-1"
                    />
                    <Link href="/assessment" className="flex-1">
                      <Button className="w-full min-h-[42px] rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white hover:opacity-95">
                        <Play className="h-4 w-4 mr-2" />
                        {isEn ? "Assess habit" : "Evaluar hábito"}
                      </Button>
                    </Link>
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
              {isEn ? "Start with your current priority" : "Empieza con tu prioridad actual"}
            </h2>
            <p className="text-base text-[#57534e]">
              {isEn
                ? "Take the free educational assessment to identify which habit to tackle first with your doctor."
                : "Realiza la evaluación educativa gratuita para identificar qué hábito conviene abordar primero junto a tu médico."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment">
                <Button size="lg" className="rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white px-8 hover:opacity-95">
                  {isEn ? "Free assessment" : "Evaluación gratuita"}
                </Button>
              </Link>
              <Link href="/research">
                <Button variant="outline" size="lg" className="rounded-full border-stone-300 text-[#1c1917] px-8 hover:border-[#b42c3c] hover:text-[#9f1239]">
                  {isEn ? "Browse PubMed sources" : "Ver fuentes en PubMed"}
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