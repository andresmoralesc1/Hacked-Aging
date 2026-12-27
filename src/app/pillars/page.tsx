"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Zap, Heart, Brain, ArrowRight, ExternalLink, Award } from "lucide-react";
import MedicalDisclaimer from "@/components/ui/medical-disclaimer";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function PillarsPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [activePillar, setActivePillar] = useState<number | null>(null);

  const pillars = [
    {
      id: 1,
      icon: <Shield className="h-7 w-7 text-[#b42c3c]" />,
      title: isEn ? "Strength training" : "Entrenamiento de fuerza",
      subtitle: isEn ? "Defense against sarcopenia" : "Defensa contra la sarcopenia",
      description: isEn
        ? "Preserving muscle strength and mass is essential for physical independence, metabolic health, and healthy aging."
        : "Mantener fuerza y masa muscular es esencial para la independencia física, la salud metabólica y el envejecimiento saludable.",
      image: "/images/pillars-strength.jpg",
      benefits: isEn
        ? [
            "Helps preserve muscle mass and bone mineral density",
            "Supports insulin sensitivity and resting metabolism",
            "Lowers risk of falls and functional frailty",
            "Complements aerobic cardiovascular training",
          ]
        : [
            "Ayuda a preservar masa muscular y densidad ósea",
            "Apoya la sensibilidad a la insulina y el metabolismo basal",
            "Reduce riesgo de caídas y fragilidad funcional",
            "Complementa el entrenamiento cardiovascular aeróbico",
          ],
      evidence: isEn
        ? [
            { label: "All-cause mortality", value: "−10% to −17%" },
            { label: "Observed peak dose", value: "30–60 min/wk" },
            { label: "Verified source", value: "Momma et al., BJSM 2022" },
          ]
        : [
            { label: "Mortalidad por todas las causas", value: "−10% a −17%" },
            { label: "Dosis pico observada", value: "30–60 min/sem" },
            { label: "Fuente verificada", value: "Momma et al., BJSM 2022" },
          ],
      url: "https://pubmed.ncbi.nlm.nih.gov/35228201/",
    },
    {
      id: 2,
      icon: <Heart className="h-7 w-7 text-[#9f1239]" />,
      title: isEn ? "Aerobic capacity (VO₂max)" : "Capacidad aeróbica (VO₂max)",
      subtitle: isEn ? "Cardiorespiratory fitness" : "Salud cardiorrespiratoria",
      description: isEn
        ? "Cardiorespiratory performance measured by treadmill exercise testing is one of the strongest predictors of long-term survival."
        : "El rendimiento cardiorrespiratorio medido en prueba de esfuerzo es uno de los predictores más potentes de supervivencia a largo plazo.",
      image: "/images/protocols-medical.jpg",
      benefits: isEn
        ? [
            "Sustainable aerobic base built through regular moderate exercise",
            "Tracking resting heart rate and post-exercise recovery",
            "Lower risk-adjusted mortality as fitness rises",
            "Direct support for vascular and mitochondrial function",
          ]
        : [
            "Base aeróbica sostenible mediante ejercicio moderado regular",
            "Monitoreo de frecuencia cardíaca en reposo y recuperación",
            "Menor riesgo ajustado de mortalidad a mayor aptitud física",
            "Soporte directo a la función vascular y mitocondrial",
          ],
      evidence: isEn
        ? [
            { label: "Cleveland Clinic cohort", value: "122,007 adults" },
            { label: "Low vs. elite fitness (aHR)", value: "5.04× risk" },
            { label: "Verified source", value: "Mandsager, JAMA Netw 2018" },
          ]
        : [
            { label: "Cohorte Cleveland Clinic", value: "122,007 adultos" },
            { label: "Aptitud baja vs. élite (aHR)", value: "5.04× riesgo" },
            { label: "Fuente verificada", value: "Mandsager, JAMA Netw 2018" },
          ],
      url: "https://pubmed.ncbi.nlm.nih.gov/30646252/",
    },
    {
      id: 3,
      icon: <Zap className="h-7 w-7 text-[#b42c3c]" />,
      title: isEn ? "Metabolic health & waist" : "Salud metabólica y cintura",
      subtitle: isEn ? "Central adiposity management" : "Control de adiposidad central",
      description: isEn
        ? "Central and visceral fat captures cardiovascular and metabolic risk that body weight or BMI alone often misses."
        : "La grasa central/visceral aporta información de riesgo cardiovascular y metabólico que el peso total o el IMC por sí solos no reflejan.",
      image: "/images/hormones-balance.jpg",
      benefits: isEn
        ? [
            "Simple tracking of waist and waist-to-hip measurements",
            "Focus on sustainable nutrition and adequate protein",
            "Periodic evaluation alongside physician-ordered blood labs",
            "Early prevention against insulin resistance",
          ]
        : [
            "Seguimiento sencillo de circunferencia de cintura y cadera",
            "Enfoque en hábitos alimentarios sostenibles y proteína adecuada",
            "Evaluación periódica junto con analítica sanguínea médica",
            "Prevención temprana frente a resistencia a la insulina",
          ],
      evidence: isEn
        ? [
            { label: "Cohorts pooled", value: "72 studies" },
            { label: "Independent of BMI", value: "Yes (dose-response)" },
            { label: "Verified source", value: "Jayedi et al., BMJ 2020" },
          ]
        : [
            { label: "Estudios incluidos", value: "72 cohortes" },
            { label: "Independiente del IMC", value: "Sí (dosis-respuesta)" },
            { label: "Fuente verificada", value: "Jayedi et al., BMJ 2020" },
          ],
      url: "https://pubmed.ncbi.nlm.nih.gov/32967840/",
    },
    {
      id: 4,
      icon: <Brain className="h-7 w-7 text-[#9f1239]" />,
      title: isEn ? "Sleep & recovery (HRV)" : "Sueño y recuperación (HRV)",
      subtitle: isEn ? "Autonomic nervous system balance" : "Regulación del sistema nervioso",
      description: isEn
        ? "Both short and excessively long sleep associate with higher mortality risk, while HRV adds context on autonomic recovery."
        : "Dormir de forma insuficiente o excesiva se asocia con mayor riesgo de mortalidad; la HRV aporta contexto sobre tu recuperación autonómica.",
      image: "/images/recovery-therapy.jpg",
      benefits: isEn
        ? [
            "Protect a consistent 7–8 hour window of restorative sleep",
            "Track HRV longitudinally against your personal baseline",
            "Light hygiene, steady bedtimes, and stress regulation",
            "Recovery matched to your actual training load",
          ]
        : [
            "Proteger una ventana regular de 7–8 horas de sueño",
            "Seguimiento longitudinal de HRV respecto a tu línea base",
            "Higiene lumínica, horarios consistentes y manejo de estrés",
            "Recuperación adaptada a tu carga real de entrenamiento",
          ],
      evidence: isEn
        ? [
            { label: "Sleep meta-analysis", value: ">1.3M adults" },
            { label: "Short sleep (<6 h)", value: "RR 1.12" },
            { label: "Verified source", value: "Cappuccio, Sleep 2010" },
          ]
        : [
            { label: "Meta-análisis de sueño", value: ">1.3M adultos" },
            { label: "Sueño corto (<6 h)", value: "RR 1.12" },
            { label: "Fuente verificada", value: "Cappuccio, Sleep 2010" },
          ],
      url: "https://pubmed.ncbi.nlm.nih.gov/20469800/",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-5 max-w-4xl mx-auto mt-4">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239]">
              {isEn ? "Verifiable evidence foundations" : "Fundamentos con evidencia verificable"}
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-[-0.03em]">
              {isEn ? "The 4 Pillars of " : "Los 4 Pilares de la "}
              <span className="headline-brand-gradient font-normal">
                {isEn ? "data-driven longevity" : "longevidad basada en datos"}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-[#57534e] max-w-3xl mx-auto leading-relaxed">
              {isEn
                ? "Four systems backed directly by meta-analyses and cohort studies indexed on PubMed. Click each pillar to inspect its original source."
                : "Cuatro sistemas con respaldo directo en meta-análisis y cohortes publicadas en PubMed. Haz clic en cada pilar para consultar su fuente original."}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {pillars.map((pillar) => (
              <Card
                key={pillar.id}
                className={`group relative overflow-hidden border border-stone-200 bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer ${
                  activePillar === pillar.id ? "ring-2 ring-[#b42c3c]" : ""
                }`}
                onClick={() => setActivePillar(activePillar === pillar.id ? null : pillar.id)}
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-stone-950/20 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <div className="p-2.5 bg-white/95 backdrop-blur-sm rounded-xl shadow-sm">
                      {pillar.icon}
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 text-white text-xs font-semibold tracking-[0.06em]">
                    {isEn ? `Pillar 0${pillar.id}` : `Pilar 0${pillar.id}`}
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 flex-1">
                      <CardTitle className="text-2xl font-medium text-[#1c1917]">
                        {pillar.title}
                      </CardTitle>
                      <p className="text-sm text-[#9f1239] font-medium">{pillar.subtitle}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={isEn ? "View details" : "Ver detalles"}
                    >
                      <ArrowRight
                        className={`h-4 w-4 text-[#1c1917] transition-transform duration-200 ${
                          activePillar === pillar.id ? "rotate-90" : "group-hover:translate-x-0.5"
                        }`}
                      />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-sm text-[#44403c] leading-relaxed">{pillar.description}</p>

                  {activePillar === pillar.id && (
                    <div className="space-y-5 pt-2 border-t border-stone-200 animate-fade-in">
                      <div>
                        <h4 className="font-semibold text-sm mb-3 flex items-center gap-2 text-[#1c1917]">
                          <Award className="h-4 w-4 text-[#b42c3c]" />
                          {isEn ? "Practical focus" : "Enfoque práctico"}
                        </h4>
                        <ul className="grid gap-2 text-sm text-[#44403c]">
                          {pillar.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <span className="text-[#b42c3c]">·</span>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-rose-50/50 border border-stone-200 rounded-xl p-4 space-y-3">
                        <div className="grid gap-2.5">
                          {pillar.evidence.map((item, index) => (
                            <div key={index} className="flex justify-between items-center text-sm gap-4">
                              <span className="text-[#57534e]">{item.label}</span>
                              <span className="font-semibold text-[#9f1239] tabular-nums text-right">
                                {item.value}
                              </span>
                            </div>
                          ))}
                        </div>
                        <a
                          href={pillar.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f1239] hover:underline pt-2 border-t border-stone-200 w-full"
                        >
                          <span>
                            {isEn ? "Open original study on PubMed" : "Abrir estudio original en PubMed"}
                          </span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-stone-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-[#1c1917]">
              {isEn ? "Start by measuring your habits" : "Comienza midiendo tus hábitos"}
            </h2>
            <p className="text-base text-[#57534e]">
              {isEn
                ? "Complete a free educational assessment to identify which pillar deserves attention first."
                : "Completa una evaluación educativa gratuita para identificar qué pilar conviene priorizar primero."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment">
                <Button size="lg" className="rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white px-8 hover:opacity-95">
                  {isEn ? "Start free assessment" : "Iniciar evaluación gratis"}
                </Button>
              </Link>
              <Link href="/research">
                <Button variant="outline" size="lg" className="rounded-full border-stone-300 text-[#1c1917] px-8 hover:border-[#b42c3c] hover:text-[#9f1239]">
                  {isEn ? "Browse all sources" : "Ver todas las fuentes"}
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