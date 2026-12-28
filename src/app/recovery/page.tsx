"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Brain, Zap, Shield, CheckCircle, ExternalLink, Clock } from "lucide-react";
import MedicalDisclaimer from "@/components/ui/medical-disclaimer";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SessionTimers } from "@/components/recovery/SessionTimers";
import { AddToGoalsButton } from "@/components/dashboard/AddToGoalsButton";
import type { PillarId } from "@/lib/db-types";

export default function RecoveryPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const recoveryProtocols = [
    {
      id: 1,
      pillar: "cardio" as PillarId,
      targetPerWeek: 3,
      icon: <Heart className="h-5 w-5 text-[#b42c3c]" />,
      title: isEn
        ? "Heat therapy (traditional dry sauna)"
        : "Terapia térmica (sauna tradicional)",
      evidenceLevel: isEn ? "Strong observational" : "Observacional sólida",
      description: isEn
        ? "In Finland's KIHD cohort (2,315 men followed for 20.7 years), frequent dry sauna bathing showed a clear dose-response link with lower cardiovascular mortality."
        : "En la cohorte finlandesa KIHD (2,315 hombres seguidos 20.7 años), la sauna seca frecuente mostró una clara relación dosis-respuesta con menor mortalidad cardiovascular.",
      image: "/images/recovery-therapy.jpg",
      benefits: isEn
        ? [
            "2–3×/wk: −24% all-cause mortality",
            "4–7×/wk: −40% all-cause mortality",
            "−50% fatal CVD (4–7×/wk)",
          ]
        : [
            "2–3×/sem: −24% mortalidad general",
            "4–7×/sem: −40% mortalidad general",
            "−50% ECV fatal (4–7×/sem)",
          ],
      caveat: isEn
        ? "Observational finding in traditional Finnish dry sauna; consult your doctor if you have cardiovascular conditions."
        : "Hallazgo observacional en sauna seca tradicional; consulta a tu médico si tienes patología cardiovascular.",
      citationLabel: "Laukkanen et al., JAMA Intern Med 2015 (PMID 25705824)",
      url: "https://pubmed.ncbi.nlm.nih.gov/25705824/",
    },
    {
      id: 2,
      pillar: "sleep" as PillarId,
      targetPerWeek: 5,
      icon: <Brain className="h-5 w-5 text-[#9f1239]" />,
      title: isEn ? "Consistent sleep & HRV" : "Sueño consistente y HRV",
      evidenceLevel: isEn ? "Meta-analysis" : "Meta-análisis",
      description: isEn
        ? "Nightly regularity (7–8 h) and longitudinal heart rate variability (HRV) tracking let you monitor autonomic nervous system balance without guesswork."
        : "La regularidad nocturna (7–8 h) y el seguimiento longitudinal de variabilidad cardíaca (HRV) permiten evaluar el balance del sistema nervioso autónomo sin adivinar.",
      image: "/images/research-lab.jpg",
      benefits: isEn
        ? [
            "<6 h sleep: RR 1.12 mortality",
            ">9 h sleep: RR 1.30 mortality",
            "Lower HRV predicts higher risk",
          ]
        : [
            "<6 h sueño: RR 1.12 mortalidad",
            ">9 h sueño: RR 1.30 mortalidad",
            "HRV baja predice mayor riesgo",
          ],
      caveat: isEn
        ? "Interpret HRV against your weekly personal baseline rather than any single isolated night."
        : "Interpreta la HRV comparando con tu línea base semanal, nunca por una sola noche aislada.",
      citationLabel: "Cappuccio 2010 (PMID 20469800) · Jarczok 2022 (PMID 36243195)",
      url: "https://pubmed.ncbi.nlm.nih.gov/20469800/",
    },
    {
      id: 3,
      pillar: "stress" as PillarId,
      targetPerWeek: 3,
      icon: <Zap className="h-5 w-5 text-[#b42c3c]" />,
      title: isEn
        ? "Photobiomodulation (red / NIR light)"
        : "Fotobiomodulación (luz roja / NIR)",
      evidenceLevel: isEn ? "Mechanistic" : "Mecanística",
      description: isEn
        ? "Red and near-infrared light interacts with mitochondrial cytochrome c oxidase (Complex IV), supporting membrane potential and cellular ATP synthesis."
        : "La luz roja e infrarroja cercana actúa sobre la citocromo c oxidasa (Complejo IV) en la mitocondria, ayudando a restaurar el potencial de membrana y la síntesis celular de ATP.",
      image: "/images/protocols-medical.jpg",
      benefits: isEn
        ? [
            "Interaction at Complex IV",
            "Dissociation of inhibitory nitric oxide",
            "Potential support for tissue repair",
          ]
        : [
            "Interacción en Complejo IV",
            "Disociación de óxido nítrico inhibitorio",
            "Potencial soporte a reparación tisular",
          ],
      caveat: isEn
        ? "Clinical outcomes depend strictly on dose, wavelength, and device irradiance."
        : "Los resultados clínicos dependen estrictamente de dosis, longitud de onda e irradiancia del equipo.",
      citationLabel: "Hamblin M.R., Photochem Photobiol 2018 (PMID 29164625)",
      url: "https://pubmed.ncbi.nlm.nih.gov/29164625/",
    },
    {
      id: 4,
      pillar: "stress" as PillarId,
      targetPerWeek: 3,
      icon: <Shield className="h-5 w-5 text-[#9f1239]" />,
      title: isEn
        ? "Pulsed electromagnetic fields (PEMF)"
        : "Campos electromagnéticos pulsados (PEMF)",
      evidenceLevel: isEn ? "Emerging evidence" : "Evidencia emergente",
      description: isEn
        ? "Osteoarthritis trials report short-term improvements in pain (VAS) and function (WOMAC), though commercial device evidence still shows wide technical variability."
        : "Ensayos en osteoartritis reportan mejoras a corto plazo en dolor (VAS) y función (WOMAC), aunque la evidencia comercial aún presenta alta variabilidad técnica.",
      image: "/images/hormones-balance.jpg",
      benefits: isEn
        ? [
            "Short-term relief in some OA trials",
            "Non-invasive adjunctive approach",
            "Requires standardized dosing parameters",
          ]
        : [
            "Alivio corto plazo en algunos ensayos de OA",
            "Enfoque no invasivo y complementario",
            "Requiere estandarización de parámetros",
          ],
      caveat: isEn
        ? "We classify PEMF as an emerging adjunctive tool, never a replacement for medical care."
        : "Clasificamos PEMF como herramienta complementaria emergente, nunca sustituto de tratamiento médico.",
      citationLabel: "Cianni et al., J Clin Med 2024 (PMID 38610722)",
      url: "https://pubmed.ncbi.nlm.nih.gov/38610722/",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-5 max-w-4xl mx-auto mt-4">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239]">
              {isEn
                ? "Recovery with scientific transparency"
                : "Recuperación con transparencia científica"}
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-[-0.03em]">
              {isEn ? "Recovery " : "Modalidades de "}
              <span className="headline-brand-gradient font-normal">
                {isEn ? "modalities" : "recuperación"}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-[#57534e] max-w-3xl mx-auto leading-relaxed">
              {isEn
                ? "We grade each modality by its real level of published PubMed evidence — with explicit grades and direct links to primary sources."
                : "Clasificamos cada modalidad según el nivel real de evidencia publicada en PubMed —con grado explícito y enlaces directos a la fuente primaria."}
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-[#57534e]">
              <span className="inline-flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-[#b42c3c]" />
                {isEn ? "Explicit evidence grades" : "Grado de evidencia explícito"}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#b42c3c]" />
                {isEn ? "Direct PubMed links" : "Enlaces directos a PubMed"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <SessionTimers />
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {recoveryProtocols.map((protocol) => (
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
                    {protocol.evidenceLevel}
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
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-1.5 text-sm text-[#44403c]">
                    {protocol.benefits.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#b42c3c] mt-0.5">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-rose-50/50 border border-stone-200 rounded-xl p-4 space-y-2">
                    <p className="text-xs text-[#57534e] leading-relaxed">{protocol.caveat}</p>
                    <a
                      href={protocol.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f1239] hover:underline"
                    >
                      <span>{protocol.citationLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <AddToGoalsButton
                    title={protocol.title}
                    pillar={protocol.pillar}
                    targetPerWeek={protocol.targetPerWeek}
                    size="md"
                    variant="outline"
                    className="w-full"
                  />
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
              {isEn
                ? "Prioritize the fundamentals before buying hardware"
                : "Prioriza lo básico antes de invertir en equipos"}
            </h2>
            <p className="text-base text-[#57534e]">
              {isEn
                ? "Consistent sleep, weekly strength training, and aerobic fitness offer the strongest evidence at the lowest cost."
                : "Sueño regular, fuerza semanal y capacidad aeróbica ofrecen la evidencia más sólida y menor costo."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment">
                <Button size="lg" className="rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white px-8 hover:opacity-95">
                  {isEn ? "Personal assessment" : "Evaluación personalizada"}
                </Button>
              </Link>
              <Link href="/research">
                <Button variant="outline" size="lg" className="rounded-full border-stone-300 text-[#1c1917] px-8 hover:border-[#b42c3c] hover:text-[#9f1239]">
                  {isEn ? "Browse all studies" : "Ver todos los estudios"}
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