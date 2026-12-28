"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Droplet,
  Heart,
  Dumbbell,
  Brain,
  Zap,
  ExternalLink,
  BookOpen,
  X,
} from "lucide-react";
import { SkeletonScene } from "@/components/three/SkeletonScene";
import {
  getAnatomyHotspots,
  getSectionNavLabels,
  SECTION_KEYFRAMES,
  type AnatomyHotspot,
  type HotspotId,
} from "@/components/three/anatomyData";
import { getFeaturedStudies } from "@/data/evidence";
import { useLanguage } from "@/components/i18n/LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

const HOTSPOT_ICONS: Record<HotspotId, React.ReactNode> = {
  heart: <Heart className="h-4 w-4 stroke-[1.6]" />,
  lungs: <Dumbbell className="h-4 w-4 stroke-[1.6]" />,
  cervical: <Zap className="h-4 w-4 stroke-[1.6]" />,
  belly: <Brain className="h-4 w-4 stroke-[1.6]" />,
};

const COPY = {
  es: {
    dialogClose: "Cerrar detalle del pilar",
    dialogCta: "Evaluar este pilar",
    dialogFootnote: "*Hallazgo observacional o de meta-análisis; no garantiza resultados individuales.",
    heroEyebrow: "Hacked Aging · Medicina 3.0 con evidencia verificable",
    heroBioPrefix: "Tu biología dice",
    heroBioAria: (age: string) =>
      `Tu biología dice ${age}. Haz clic para comparar edad biológica 65 versus meta 40.`,
    heroSub:
      "Sin datos, podrías envejecer más rápido que tu calendario. Traducimos estudios revisados por pares de PubMed en protocolos diarios claros para adultos mayores de 40.",
    heroRiskLabel: "Ejemplo ilustrativo ·",
    heroRiskBtn: "Ver meta saludable (40)",
    heroGoalLabel: "Meta de longevidad activa ·",
    heroGoalBtn: "Comparar con envejecimiento acelerado (65)",
    heroCtaPrimary: "Evaluación gratuita",
    heroCtaSecondary: "Explorar 4 pilares",
    heroDragHint: "Arrastra el cuerpo para girarlo",
    stampAria: "Hacked Aging, Medicina 3.0 basada en evidencia científica",
    stampPathText: "HACKED AGING · MEDICINA 3.0 · EVIDENCIA PUBMED ·",
    stampUnit: "AÑOS",
    metrics: [
      { value: "4", label: "Pilares biológicos" },
      { value: "5", label: "Evaluaciones gratis" },
      { value: "8", label: "Estudios PubMed enlazados" },
      { value: "3.0", label: "Enfoque preventivo" },
    ],
    pillarsEyebrow: "Los 4 Pilares de Optimización",
    pillarsTitle1: "Domina tu biología.",
    pillarsTitle2: "Cuatro sistemas con respaldo clínico.",
    heartSub: "max y corazón",
    sectionProgressAria: "Progreso de secciones",
    goTo: "Ir a",
    medEyebrow: "Filosofía Medicina 3.0",
    medTitle1: "De la medicina reactiva",
    medTitle2: "a la prevención con datos.",
    medSub:
      "La medicina tradicional suele actuar cuando la enfermedad ya apareció. El enfoque preventivo monitorea con anticipación la capacidad aeróbica, la fuerza muscular, la adiposidad central y el descanso.",
    medQuote:
      "El futuro de la salud es personalizado, preventivo y basado en datos.",
    medQuoteAuthor: "Peter Attia, MD · Médico de longevidad (Outlive)",
    medMetrics: [
      {
        code: "HRV",
        title: "Variabilidad cardíaca",
        detail: "Indicador autonómico asociado en meta-análisis con riesgo de mortalidad (Jarczok, 2022).",
      },
      {
        code: "RHR",
        title: "Frecuencia en reposo",
        detail: "Referencia práctica de eficiencia cardiovascular basal registrada en wearables.",
      },
      {
        code: "Sueño",
        title: "Duración y regularidad",
        detail: "Curva en U: <6 h (RR 1.12) o >9 h (RR 1.30) se asocian a mayor riesgo (Cappuccio, 2010).",
      },
      {
        code: "VO₂",
        title: "Capacidad aeróbica",
        detail: "Baja aptitud vs. élite muestra ~5× diferencia de riesgo ajustado (Mandsager, 2018).",
      },
    ],
    recEyebrow: "Recuperación · Evidencia graduada",
    recTitle1: "Modalidades de recuperación",
    recTitle2: "con fuentes reales.",
    recSub:
      "Clasificamos cada modalidad según su nivel de evidencia publicada: observacional sólida, mecanística o emergente.",
    recCtaPrimary: "Evaluación gratis",
    recCtaSecondary: "Ver guía de recuperación",
    recTools: [
      {
        title: "Sauna tradicional seca",
        category: "Evidencia observacional",
        benefit: "4–7 sesiones/sem asociadas con −40% mortalidad general en cohorte finlandesa",
        badge: "JAMA Intern Med 2015",
        url: "https://pubmed.ncbi.nlm.nih.gov/25705824/",
      },
      {
        title: "Luz roja e infrarrojo cercano",
        category: "Evidencia mecanística",
        benefit: "Actúa sobre citocromo c oxidasa (Complejo IV) y potencial mitocondrial / ATP",
        badge: "Photochem Photobiol 2018",
        url: "https://pubmed.ncbi.nlm.nih.gov/29164625/",
      },
      {
        title: "Campos electromagnéticos (PEMF)",
        category: "Evidencia emergente",
        benefit: "Mejoras a corto plazo en dolor articular en OA; alta heterogeneidad entre equipos",
        badge: "J Clin Med 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/38610722/",
      },
    ],
    diagEyebrow: "Diagnóstico educativo gratuito",
    diagTitle1: "Evaluación personalizada de longevidad.",
    diagTitle2: "Identifica primero tu hábito prioritario.",
    diagSub:
      "Completa cuestionarios enfocados en longevidad, sueño, recuperación, nutrición y manejo del estrés —sin crear cuenta.",
    diagCta: "Iniciar evaluación",
    protoEyebrow: "Protocolos de Medicina 3.0",
    protoTitle1: "Guías diarias claras.",
    protoTitle2: "Respaldadas por estudios revisados por pares.",
    protoSub:
      "Estructuras prácticas de ejercicio aeróbico, fuerza, descanso y salud metabólica enlazadas directamente a estudios en PubMed.",
    protoCta: "Ver todos los protocolos",
    evEyebrow: "Respaldo científico · Fuentes verificables en PubMed",
    evTitle1: "Evidencia real que sostiene",
    evTitle2: "lo que hacemos.",
    evCta: "Ver los 8 estudios completos",
    evReadLabel: "Leer en PubMed",
    evNote:
      "Nota editorial: los estudios citados son revisados por pares (PubMed / DOI). Las asociaciones epidemiológicas no equivalen a garantías médicas individuales.",
    founderEyebrow: "Fundador · Hacked Aging",
    founderAlt: "Andrés Morales, fundador de Hacked Aging",
    founderTitle1: "Creado por Andrés Morales.",
    founderTitle2: "Cerrando la brecha entre la ciencia y tu rutina diaria.",
    founderSub:
      "Especialista en IA y automatización que construye Hacked Aging para traducir literatura científica verificable en herramientas claras, evaluaciones y futuros módulos de análisis asistidos por IA.",
    founderLinkStory: "Conocer la historia completa",
    founderLinkPartner: "Vacante de socio médico",
    founderLinkResearch: "Biblioteca de fuentes",
  },
  en: {
    dialogClose: "Close pillar details",
    dialogCta: "Assess this pillar",
    dialogFootnote: "*Observational or meta-analytic finding; does not guarantee individual outcomes.",
    heroEyebrow: "Hacked Aging · Medicine 3.0 with verifiable evidence",
    heroBioPrefix: "Your biology says",
    heroBioAria: (age: string) =>
      `Your biology says ${age}. Click to compare biological age 65 versus target 40.`,
    heroSub:
      "Without data, you may age faster than your calendar. We translate peer-reviewed PubMed studies into clear daily protocols for adults over 40.",
    heroRiskLabel: "Illustrative example ·",
    heroRiskBtn: "View healthy target (40)",
    heroGoalLabel: "Longevity target active ·",
    heroGoalBtn: "Compare with accelerated aging (65)",
    heroCtaPrimary: "Free assessment",
    heroCtaSecondary: "Explore 4 pillars",
    heroDragHint: "Drag the body to rotate",
    stampAria: "Hacked Aging, evidence-based Medicine 3.0",
    stampPathText: "HACKED AGING · MEDICINE 3.0 · PUBMED EVIDENCE ·",
    stampUnit: "YEARS",
    metrics: [
      { value: "4", label: "Biological pillars" },
      { value: "5", label: "Free assessments" },
      { value: "8", label: "Linked PubMed studies" },
      { value: "3.0", label: "Preventive focus" },
    ],
    pillarsEyebrow: "The 4 Pillars of Optimization",
    pillarsTitle1: "Master your biology.",
    pillarsTitle2: "Four systems backed by clinical evidence.",
    heartSub: "max & heart",
    sectionProgressAria: "Section progress",
    goTo: "Go to",
    medEyebrow: "Medicine 3.0 Philosophy",
    medTitle1: "From reactive medicine",
    medTitle2: "to data-led prevention.",
    medSub:
      "Traditional medicine often reacts after disease appears. A preventive approach tracks aerobic capacity, muscular strength, central adiposity, and restorative sleep early.",
    medQuote:
      "The future of health is personalized, preventive, and data-driven.",
    medQuoteAuthor: "Peter Attia, MD · Longevity physician (Outlive)",
    medMetrics: [
      {
        code: "HRV",
        title: "Heart rate variability",
        detail: "Autonomic marker associated with mortality risk in meta-analyses (Jarczok, 2022).",
      },
      {
        code: "RHR",
        title: "Resting heart rate",
        detail: "Practical baseline indicator of cardiovascular efficiency tracked via wearables.",
      },
      {
        code: "Sleep",
        title: "Duration & consistency",
        detail: "U-shaped link: <6 h (RR 1.12) or >9 h (RR 1.30) associate with higher risk (Cappuccio, 2010).",
      },
      {
        code: "VO₂",
        title: "Aerobic capacity",
        detail: "Low vs. elite fitness shows ~5× difference in adjusted mortality risk (Mandsager, 2018).",
      },
    ],
    recEyebrow: "Recovery · Graded evidence",
    recTitle1: "Recovery modalities",
    recTitle2: "with real sources.",
    recSub:
      "We grade each modality by its real level of published evidence: strong observational, mechanistic, or emerging.",
    recCtaPrimary: "Free assessment",
    recCtaSecondary: "View recovery guide",
    recTools: [
      {
        title: "Traditional dry sauna",
        category: "Observational evidence",
        benefit: "4–7 sessions/wk associated with −40% all-cause mortality in Finnish cohort",
        badge: "JAMA Intern Med 2015",
        url: "https://pubmed.ncbi.nlm.nih.gov/25705824/",
      },
      {
        title: "Red & near-infrared light",
        category: "Mechanistic evidence",
        benefit: "Targets cytochrome c oxidase (Complex IV) and mitochondrial ATP synthesis",
        badge: "Photochem Photobiol 2018",
        url: "https://pubmed.ncbi.nlm.nih.gov/29164625/",
      },
      {
        title: "Pulsed electromagnetic fields (PEMF)",
        category: "Emerging evidence",
        benefit: "Short-term OA pain relief in trials; high parameter heterogeneity across devices",
        badge: "J Clin Med 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/38610722/",
      },
    ],
    diagEyebrow: "Free educational diagnostics",
    diagTitle1: "Personalized longevity assessment.",
    diagTitle2: "Pinpoint your priority habit first.",
    diagSub:
      "Complete focused questionnaires covering longevity, sleep, recovery, nutrition, and stress management — no account required.",
    diagCta: "Start assessment",
    protoEyebrow: "Medicine 3.0 protocols",
    protoTitle1: "Clear daily guides.",
    protoTitle2: "Backed by peer-reviewed research.",
    protoSub:
      "Practical frameworks for aerobic training, strength, sleep, and metabolic health linked directly to peer-reviewed PubMed studies.",
    protoCta: "Browse all protocols",
    evEyebrow: "Scientific backing · Verifiable PubMed sources",
    evTitle1: "Real evidence supporting",
    evTitle2: "what we build.",
    evCta: "Explore all 8 studies",
    evReadLabel: "Read on PubMed",
    evNote:
      "Editorial note: all cited papers are peer-reviewed (PubMed / DOI). Epidemiological associations do not guarantee individual medical outcomes.",
    founderEyebrow: "Founder · Hacked Aging",
    founderAlt: "Andrés Morales, founder of Hacked Aging",
    founderTitle1: "Built by Andrés Morales.",
    founderTitle2: "Closing the gap between science and your daily routine.",
    founderSub:
      "AI and automation specialist building Hacked Aging to translate verifiable scientific literature into clear tools, assessments, and future AI-assisted biomarker workflows.",
    founderLinkStory: "Read the full story",
    founderLinkPartner: "Medical partner opening",
    founderLinkResearch: "Sources library",
  },
} as const;

export default function LongevityLanding() {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const hotspots = getAnatomyHotspots(lang);
  const sectionLabels = getSectionNavLabels(lang);
  const featuredStudies = getFeaturedStudies(lang);

  const storyContainerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const sceneWakeRef = useRef<(() => void) | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeSection, setActiveSection] = useState(0);
  const [isPastStage, setIsPastStage] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotId | null>(null);
  const [heroBioAge, setHeroBioAge] = useState<"65" | "40">("65");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.01 : 1.15,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: !prefersReducedMotion,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = () => ScrollTrigger.update();
    lenis.on("scroll", handleLenisScroll);

    const rafTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    let lastIdx = -1;
    const ctx = gsap.context(() => {
      if (!storyContainerRef.current) return;

      ScrollTrigger.create({
        trigger: storyContainerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          scrollProgressRef.current = p;
          sceneWakeRef.current?.();

          const nextIdx = Math.min(
            SECTION_KEYFRAMES.length - 1,
            Math.max(0, Math.round(p * (SECTION_KEYFRAMES.length - 1)))
          );
          if (nextIdx !== lastIdx) {
            lastIdx = nextIdx;
            setActiveSection(nextIdx);
          }
        },
        onLeave: () => setIsPastStage(true),
        onEnterBack: () => setIsPastStage(false),
      });
    }, storyContainerRef);

    const handleJumpEvent = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const target = document.getElementById(id);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.05 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("hackedaging:jump", handleJumpEvent);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("hackedaging:jump", handleJumpEvent);
      ctx.revert();
      gsap.ticker.remove(rafTick);
      lenis.off("scroll", handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const jumpToSection = useCallback((index: number) => {
    const target = sectionRefs.current[index];
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.0 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleSelectHotspot = useCallback((hotspot: AnatomyHotspot) => {
    setSelectedHotspot((prev) => (prev === hotspot.id ? null : hotspot.id));
  }, []);

  const toggleHeroBioAge = () => {
    setHeroBioAge((prev) => (prev === "65" ? "40" : "65"));
  };

  const selectedHotspotData = selectedHotspot
    ? hotspots.find((h) => h.id === selectedHotspot) ?? null
    : null;

  return (
    <div className="relative bg-[#fdfbf9] text-[#1c1917]">
      {/* Fixed warm coral-red X-ray scene */}
      <div
        className={`fixed inset-0 z-10 transition-opacity duration-500 ${
          isPastStage ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <SkeletonScene
          scrollProgressRef={scrollProgressRef}
          wakeRef={sceneWakeRef}
          activeSection={activeSection}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={handleSelectHotspot}
          paused={isPastStage}
        />
      </div>

      {/* Selected pillar detail drawer with real PubMed citation */}
      {selectedHotspotData && !isPastStage && (
        <div
          role="dialog"
          aria-label={selectedHotspotData.fullLabel}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:bottom-8 md:right-10 lg:right-14 z-40 md:w-[365px] max-h-[82dvh] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-5 shadow-[0_24px_60px_rgba(127,29,29,0.14)]"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.06em] text-[#9f1239]">
                {selectedHotspotData.status} · {selectedHotspotData.secondaryMetric}
              </p>
              <h3 className="mt-1 text-[18px] font-medium tracking-[-0.015em] text-[#1c1917]">
                {selectedHotspotData.fullLabel}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedHotspot(null)}
              aria-label={t.dialogClose}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-200 text-[#44403c] transition-colors hover:bg-rose-50 hover:text-[#9f1239]"
            >
              <X className="h-4 w-4 stroke-[1.75]" />
            </button>
          </div>

          <div className="mt-4 flex items-baseline gap-2 border-y border-stone-200 py-3">
            <span className="text-[30px] font-medium tracking-[-0.03em] headline-brand-gradient tabular-nums">
              {selectedHotspotData.value}
            </span>
            <span className="text-[13px] font-normal text-[#44403c]">
              {selectedHotspotData.unit}
            </span>
          </div>

          <p className="mt-3 text-[13px] font-normal leading-relaxed text-[#44403c]">
            {selectedHotspotData.description}
          </p>

          <p className="mt-2 text-[11px] text-[#78716c]">{t.dialogFootnote}</p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100">
            <Link
              href={selectedHotspotData.href}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#9f1239] underline decoration-[#b42c3c]/40 underline-offset-4 transition-colors hover:decoration-[#9f1239]"
            >
              {t.dialogCta}
              <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
            </Link>

            <a
              href={selectedHotspotData.citationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[#57534e] hover:text-[#9f1239] transition-colors"
            >
              <span>PubMed</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}

      {/* 4-section interactive journey */}
      <div ref={storyContainerRef} className="relative z-20 pointer-events-none">
        {/* SECTION 1 — WARM HERO */}
        <section
          id="section-hero"
          ref={(el) => {
            sectionRefs.current[0] = el;
          }}
          className="relative flex min-h-screen flex-col justify-between overflow-x-clip px-4 sm:px-6 pt-24 pb-8 md:px-10 md:pt-28 md:pb-12 lg:px-14"
        >
          {/* Soft warm-paper contrast scrim so text stays razor sharp over the X-ray scene */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(253,251,249,0.96) 0%, rgba(253,251,249,0.92) 38%, rgba(253,251,249,0.68) 58%, rgba(253,251,249,0) 78%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 lg:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(253,251,249,0.92) 0%, rgba(253,251,249,0.82) 56%, rgba(253,251,249,0.5) 82%, rgba(253,251,249,0.88) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px]">
            <div className="pointer-events-auto max-w-[820px] space-y-5 sm:space-y-6">
              <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.02em] text-[#881337]">
                {t.heroEyebrow}
              </p>

              <h1 className="space-y-1.5 text-[clamp(2.15rem,5.9vw,5.2rem)] font-light leading-[1.08] tracking-[-0.038em] tabular-nums">
                <span className="flex flex-wrap items-center gap-x-[0.2em] gap-y-1 text-[#1c1917]">
                  <span>Hacked Aging</span>
                  <span
                    aria-hidden="true"
                    className="editorial-icon-orb h-[0.7em] w-[0.7em] shrink-0"
                  >
                    <Calendar className="h-[0.4em] w-[0.4em] stroke-[1.75] text-[#9f1239]" />
                  </span>
                  <span>40+.</span>
                </span>

                <button
                  type="button"
                  onClick={toggleHeroBioAge}
                  aria-label={t.heroBioAria(heroBioAge)}
                  className="flex flex-wrap items-center gap-x-[0.2em] gap-y-1 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] rounded-md"
                >
                  <span className="headline-brand-gradient">{t.heroBioPrefix}</span>
                  <span
                    aria-hidden="true"
                    className="editorial-icon-orb h-[0.7em] w-[0.7em] shrink-0"
                  >
                    <Droplet className="h-[0.4em] w-[0.4em] stroke-[1.75] text-[#b42c3c]" />
                  </span>
                  <span className="headline-brand-gradient">{heroBioAge}.</span>
                </button>
              </h1>

              <p className="max-w-[520px] text-[16px] md:text-[17px] font-normal leading-[1.6] text-[#292524]">
                {t.heroSub}
              </p>

              <p className="text-[13px] font-medium text-[#44403c]">
                {heroBioAge === "65" ? (
                  <>
                    {t.heroRiskLabel}{" "}
                    <button
                      type="button"
                      onClick={toggleHeroBioAge}
                      className="font-semibold text-[#881337] underline decoration-[#b42c3c]/55 underline-offset-4 hover:decoration-[#881337] cursor-pointer"
                    >
                      {t.heroRiskBtn}
                    </button>
                  </>
                ) : (
                  <>
                    {t.heroGoalLabel}{" "}
                    <button
                      type="button"
                      onClick={toggleHeroBioAge}
                      className="font-semibold text-[#881337] underline decoration-[#b42c3c]/55 underline-offset-4 hover:decoration-[#881337] cursor-pointer"
                    >
                      {t.heroGoalBtn}
                    </button>
                  </>
                )}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/assessment"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] py-2 pl-6 pr-2 text-[13px] font-medium text-white whitespace-nowrap shadow-[0_10px_28px_rgba(180,44,60,0.26)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfbf9]"
                >
                  <span>{t.heroCtaPrimary}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1c1917] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => jumpToSection(1)}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-[13px] font-medium text-[#1c1917] whitespace-nowrap transition-colors duration-200 hover:border-[#b42c3c] hover:bg-rose-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c]"
                >
                  <span>{t.heroCtaSecondary}</span>
                </button>

                <div className="inline-flex items-center gap-2.5 pl-1 text-[13px] font-medium text-[#292524]">
                  <span
                    aria-hidden="true"
                    className="editorial-icon-orb h-9 w-9 shrink-0 text-[#9f1239]"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5 stroke-[1.75]" />
                  </span>
                  <span>{t.heroDragHint}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1440px] pt-10">
            <div className="pointer-events-auto grid max-w-[680px] grid-cols-2 gap-y-5 gap-x-8 border-t border-stone-300/90 pt-5 sm:grid-cols-4">
              {t.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="text-[22px] font-semibold leading-none tracking-[-0.025em] text-[#1c1917] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-[12px] font-medium text-[#44403c]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Rotating circular stamp */}
          <button
            type="button"
            onClick={toggleHeroBioAge}
            aria-label={t.stampAria}
            className={`pointer-events-auto fixed bottom-7 right-7 md:bottom-10 md:right-14 z-30 hidden sm:flex h-[112px] w-[112px] md:h-[124px] md:w-[124px] items-center justify-center transition-opacity duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] rounded-full ${
              activeSection === 0 && !isPastStage
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <svg
              viewBox="0 0 140 140"
              className="stamp-rotate-slow absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="hackedAgingStampPath"
                  d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                />
              </defs>
              <text
                fill="#1c1917"
                fontSize="8.0"
                fontWeight="600"
                letterSpacing="1.9"
              >
                <textPath href="#hackedAgingStampPath" startOffset="0%">
                  {t.stampPathText}
                </textPath>
              </text>
            </svg>

            <span className="relative flex h-[66px] w-[66px] flex-col items-center justify-center rounded-full border border-[#b42c3c]/25 bg-white text-[#1c1917] shadow-[0_8px_24px_rgba(180,44,60,0.16)]">
              <span className="text-[19px] font-semibold leading-none tracking-[-0.03em] headline-brand-gradient tabular-nums">
                {heroBioAge === "65" ? "65→40" : "40+"}
              </span>
              <span className="mt-1 text-[8px] font-semibold tracking-[0.14em] text-[#57534e]">
                {t.stampUnit}
              </span>
            </span>
          </button>
        </section>

        {/* SECTION 2 — 4 PILLARS */}
        <section
          id="section-pillars"
          ref={(el) => {
            sectionRefs.current[1] = el;
          }}
          className="relative flex min-h-screen items-center px-6 py-24 md:px-10 lg:px-14"
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="pointer-events-auto max-w-[520px] space-y-9">
              <div className="space-y-4">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#9f1239]">
                  {t.pillarsEyebrow}
                </p>

                <h2
                  className="text-[clamp(2.25rem,4.2vw,3.65rem)] font-light leading-[1.06] tracking-[-0.035em] text-[#1c1917]"
                  style={{ textWrap: "balance" }}
                >
                  {t.pillarsTitle1}{" "}
                  <span className="text-[#57534e]">{t.pillarsTitle2}</span>
                </h2>
              </div>

              <ul className="space-y-4">
                {hotspots.map((hotspot) => {
                  const isSelected = selectedHotspot === hotspot.id;
                  return (
                    <li key={hotspot.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectHotspot(hotspot)}
                        className="group flex items-center gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] rounded-full pr-4"
                      >
                        <span
                          className={`editorial-icon-orb h-10 w-10 shrink-0 transition-all duration-200 ${
                            isSelected
                              ? "border-[#b42c3c] text-[#9f1239] scale-105"
                              : "text-[#9f1239] group-hover:text-[#b42c3c] group-hover:scale-105"
                          }`}
                        >
                          {HOTSPOT_ICONS[hotspot.id]}
                        </span>
                        <span className="flex flex-col">
                          <span
                            className={`text-[14px] tracking-[-0.005em] transition-colors ${
                              isSelected
                                ? "font-semibold text-[#1c1917]"
                                : "font-medium text-[#1c1917] group-hover:text-[#9f1239]"
                            }`}
                          >
                            {hotspot.title} ·{" "}
                            {hotspot.id === "heart" ? (
                              <span>
                                VO<sub className="text-[10px]">2</sub>
                                {t.heartSub}
                              </span>
                            ) : (
                              hotspot.subtitle
                            )}
                          </span>
                          <span className="mt-0.5 text-[12px] font-normal text-[#57534e] tabular-nums">
                            {hotspot.value} {hotspot.unit} · {hotspot.secondaryMetric}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div aria-label={t.sectionProgressAria} className="flex items-center gap-2 pt-2">
                {SECTION_KEYFRAMES.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => jumpToSection(idx)}
                    aria-label={`${t.goTo} ${sectionLabels[idx]}`}
                    className={`h-[3px] w-7 rounded-full transition-colors duration-200 cursor-pointer ${
                      activeSection === idx
                        ? "bg-gradient-to-r from-[#b42c3c] to-[#881337]"
                        : "bg-stone-300 hover:bg-[#b42c3c]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — MEDICINE 3.0 */}
        <section
          id="section-medicine"
          ref={(el) => {
            sectionRefs.current[2] = el;
          }}
          className="relative flex min-h-screen items-center px-6 py-24 md:px-10 lg:px-14"
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="pointer-events-auto max-w-[540px] space-y-7 rounded-2xl border border-stone-200 bg-white/95 p-5 sm:p-6 md:p-9 shadow-[0_18px_48px_rgba(127,29,29,0.08)]">
              <div className="space-y-3">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#9f1239]">
                  {t.medEyebrow}
                </p>
                <h2
                  className="text-[clamp(1.85rem,3.6vw,3.1rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#1c1917]"
                  style={{ textWrap: "balance" }}
                >
                  {t.medTitle1}{" "}
                  <span className="headline-brand-gradient font-normal">
                    {t.medTitle2}
                  </span>
                </h2>
                <p className="text-[14px] font-normal leading-relaxed text-[#44403c]">
                  {t.medSub}
                </p>
              </div>

              <div className="divide-y divide-stone-200 border-y border-stone-200">
                {t.medMetrics.map((item) => (
                  <div key={item.code} className="flex flex-col gap-1 sm:flex-row sm:gap-5 py-3.5 sm:py-4">
                    <span className="sm:w-12 shrink-0 sm:pt-0.5 text-[12px] font-semibold text-[#9f1239] tabular-nums">
                      {item.code}
                    </span>
                    <div className="space-y-0.5">
                      <h3 className="text-[14px] font-semibold text-[#1c1917]">
                        {item.title}
                      </h3>
                      <p className="text-[13px] font-normal leading-relaxed text-[#57534e]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <blockquote className="space-y-1.5 text-[13px] font-normal italic leading-relaxed text-[#1c1917]">
                <p>&ldquo;{t.medQuote}&rdquo;</p>
                <footer className="not-italic text-[12px] font-medium text-[#57534e]">
                  {t.medQuoteAuthor}
                </footer>
              </blockquote>

              <div className="flex items-center gap-2">
                {SECTION_KEYFRAMES.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => jumpToSection(idx)}
                    aria-label={`${t.goTo} ${sectionLabels[idx]}`}
                    className={`h-[3px] w-7 rounded-full transition-colors duration-200 cursor-pointer ${
                      activeSection === idx
                        ? "bg-gradient-to-r from-[#b42c3c] to-[#881337]"
                        : "bg-stone-300 hover:bg-[#b42c3c]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — RECOVERY MODALITIES WITH REAL SOURCES */}
        <section
          id="section-recovery"
          ref={(el) => {
            sectionRefs.current[3] = el;
          }}
          className="relative flex min-h-screen items-center px-6 py-24 md:px-10 lg:px-14"
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="pointer-events-auto max-w-[580px] space-y-7">
              <div className="space-y-3">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#9f1239]">
                  {t.recEyebrow}
                </p>
                <h2
                  className="text-[clamp(2.1rem,3.9vw,3.35rem)] font-light leading-[1.06] tracking-[-0.035em] text-[#1c1917]"
                  style={{ textWrap: "balance" }}
                >
                  {t.recTitle1}{" "}
                  <span className="text-[#57534e]">{t.recTitle2}</span>
                </h2>
                <p className="max-w-[490px] text-[15px] font-normal leading-[1.6] text-[#44403c]">
                  {t.recSub}
                </p>
              </div>

              <div className="divide-y divide-stone-200 border-y border-stone-200">
                {t.recTools.map((tool) => (
                  <a
                    key={tool.title}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 transition-colors hover:bg-rose-50/40 -mx-2 px-2 rounded-lg"
                  >
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#1c1917] group-hover:text-[#9f1239] transition-colors">
                        {tool.title}
                      </h3>
                      <p className="text-[13px] font-normal text-[#57534e]">
                        {tool.category} · {tool.benefit}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-[#9f1239] whitespace-nowrap">
                      <span>{tool.badge}</span>
                      <ExternalLink className="h-3 w-3" />
                    </div>
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/assessment"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] py-2 pl-6 pr-2 text-[13px] font-medium text-white whitespace-nowrap shadow-[0_8px_22px_rgba(180,44,60,0.24)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>{t.recCtaPrimary}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1c1917] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
                  </span>
                </Link>

                <Link
                  href="/recovery"
                  className="text-[13px] font-semibold text-[#1c1917] underline decoration-[#b42c3c]/45 underline-offset-4 hover:text-[#9f1239] hover:decoration-[#9f1239]"
                >
                  {t.recCtaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SECTION 5 — ASSESSMENTS, PROTOCOLS, REAL PUBMED EVIDENCE & FOUNDER */}
      <section
        id="section-protocols"
        className="relative z-20 bg-[#fdfbf9] border-t border-stone-200 px-6 py-24 md:px-10 md:py-28 lg:px-14"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 1000px" }}
      >
        <div className="mx-auto max-w-[1440px] space-y-24">
          <div className="grid divide-y divide-stone-200 border-y border-stone-200 md:grid-cols-2 md:divide-y-0">
            <div className="flex flex-col justify-between gap-8 py-10 md:py-12 md:pr-12">
              <div className="space-y-4">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#9f1239]">
                  {t.diagEyebrow}
                </p>
                <h2
                  className="text-[clamp(1.85rem,3.1vw,2.6rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#1c1917]"
                  style={{ textWrap: "balance" }}
                >
                  {t.diagTitle1}{" "}
                  <span className="text-[#57534e]">{t.diagTitle2}</span>
                </h2>
                <p className="max-w-md text-[14px] font-normal leading-relaxed text-[#44403c]">
                  {t.diagSub}
                </p>
              </div>
              <div>
                <Link
                  href="/assessment"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] py-2 pl-6 pr-2 text-[13px] font-medium text-white whitespace-nowrap shadow-sm transition-transform duration-200 hover:scale-[1.02]"
                >
                  <span>{t.diagCta}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1c1917] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 py-10 md:py-12 md:pl-12 md:border-l md:border-stone-200">
              <div className="space-y-4">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#9f1239]">
                  {t.protoEyebrow}
                </p>
                <h2
                  className="text-[clamp(1.85rem,3.1vw,2.6rem)] font-light leading-[1.08] tracking-[-0.03em] text-[#1c1917]"
                  style={{ textWrap: "balance" }}
                >
                  {t.protoTitle1}{" "}
                  <span className="text-[#57534e]">{t.protoTitle2}</span>
                </h2>
                <p className="max-w-md text-[14px] font-normal leading-relaxed text-[#44403c]">
                  {t.protoSub}
                </p>
              </div>
              <div>
                <Link
                  href="/protocols"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#1c1917] py-2 pl-6 pr-2 text-[13px] font-medium text-white whitespace-nowrap transition-transform duration-200 hover:scale-[1.02]"
                >
                  <span>{t.protoCta}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1c1917] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Verified Peer-Reviewed Evidence */}
          <div className="space-y-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-[#9f1239]">
                  {t.evEyebrow}
                </p>
                <h2 className="text-[clamp(1.85rem,3.2vw,2.7rem)] font-light tracking-[-0.03em] text-[#1c1917]">
                  {t.evTitle1}{" "}
                  <span className="text-[#57534e]">{t.evTitle2}</span>
                </h2>
              </div>
              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#9f1239] underline decoration-[#b42c3c]/40 underline-offset-4 hover:decoration-[#9f1239] whitespace-nowrap shrink-0"
              >
                {t.evCta}
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
              </Link>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {featuredStudies.map((study) => (
                <a
                  key={study.id}
                  href={study.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between gap-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-[#b42c3c]/50 hover:shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 text-[12px] font-medium text-[#57534e]">
                      <span className="text-[#9f1239] font-semibold">{study.category}</span>
                      <span className="tabular-nums">PMID {study.pmid}</span>
                    </div>

                    <div className="border-y border-stone-100 py-4">
                      <p className="text-[32px] font-medium leading-none tracking-[-0.03em] headline-brand-gradient tabular-nums">
                        {study.stat}
                      </p>
                      <p className="mt-1.5 text-[12px] font-medium text-[#57534e]">
                        {study.statLabel}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-[17px] font-medium leading-snug tracking-[-0.015em] text-[#1c1917] group-hover:text-[#9f1239] transition-colors">
                        {study.title}
                      </h3>
                      <p className="text-[13px] font-normal leading-relaxed text-[#57534e]">
                        {study.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-stone-100 pt-4 text-[12px]">
                    <span className="text-[#57534e] truncate pr-2">
                      {study.authors} · {study.journal} ({study.year})
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#9f1239]">
                      <BookOpen className="h-3.5 w-3.5" />
                      {t.evReadLabel}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <p className="text-[12px] text-[#78716c] max-w-3xl">{t.evNote}</p>
          </div>

          {/* Founder bio */}
          <div className="grid gap-10 border-t border-stone-200 pt-16 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="relative aspect-[4/5] w-full max-w-[260px] mx-auto md:mx-0 md:max-w-[280px] overflow-hidden rounded-2xl bg-stone-100 ring-1 ring-stone-200">
                <Image
                  src="/images/andres-morales.jpeg"
                  alt={t.founderAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="md:col-span-8 lg:col-span-9 space-y-5 max-w-2xl">
              <p className="text-[12px] font-semibold tracking-[0.06em] text-[#9f1239]">
                {t.founderEyebrow}
              </p>
              <h2
                className="text-[clamp(1.8rem,3vw,2.55rem)] font-light leading-[1.1] tracking-[-0.03em] text-[#1c1917]"
                style={{ textWrap: "balance" }}
              >
                {t.founderTitle1}{" "}
                <span className="text-[#57534e]">{t.founderTitle2}</span>
              </h2>
              <p className="text-[15px] font-normal leading-relaxed text-[#44403c]">
                {t.founderSub}
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-1 text-[13px] font-medium">
                <Link
                  href="/about"
                  className="text-[#9f1239] underline decoration-[#b42c3c]/40 underline-offset-4 hover:decoration-[#9f1239]"
                >
                  {t.founderLinkStory}
                </Link>
                <Link
                  href="/partnership"
                  className="text-[#44403c] hover:text-[#9f1239]"
                >
                  {t.founderLinkPartner}
                </Link>
                <Link
                  href="/research"
                  className="text-[#44403c] hover:text-[#9f1239]"
                >
                  {t.founderLinkResearch}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
