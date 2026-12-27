import type { Language } from "@/components/i18n/LanguageProvider";

export type HotspotId = "heart" | "lungs" | "cervical" | "belly";

export interface AnatomyHotspot {
  id: HotspotId;
  sectionIndex: number;
  title: string;
  subtitle: string;
  fullLabel: string;
  value: string;
  unit: string;
  secondaryMetric: string;
  status: string;
  description: string;
  citationLabel: string;
  citationUrl: string;
  href: string;
  position3D: [number, number, number];
  positionSVG: { x: number; y: number; zLayer: number };
}

export interface CameraKeyframe {
  id: string;
  navLabel: string;
  camDesktop: [number, number, number];
  camMobile: [number, number, number];
  lookAtDesktop: [number, number, number];
  lookAtMobile: [number, number, number];
  idealRotationY: number;
  svgDesktop: { xPercent: number; yPercent: number; scale: number };
  svgMobile: { xPercent: number; yPercent: number; scale: number };
  activeHotspots: HotspotId[];
}

export const ANATOMY_HOTSPOTS: readonly AnatomyHotspot[] = [
  {
    id: "heart",
    sectionIndex: 1,
    title: "Capacidad Aeróbica",
    subtitle: "VO₂max y corazón",
    fullLabel: "Capacidad Aeróbica · VO₂max y corazón",
    value: "5.0×",
    unit: "diferencia de riesgo*",
    secondaryMetric: "JAMA Netw Open 2018",
    status: "Pilar 01",
    description:
      "En 122,007 adultos evaluados en Cleveland Clinic, la baja capacidad cardiorrespiratoria mostró ~5× mayor riesgo de mortalidad ajustado frente al nivel élite (aHR 5.04; élite vs. bajo aHR 0.20).",
    citationLabel: "Ver estudio en PubMed (PMID 30646252)",
    citationUrl: "https://pubmed.ncbi.nlm.nih.gov/30646252/",
    href: "/assessment/recovery",
    position3D: [0.14, 0.24, 0.24],
    positionSVG: { x: 56.5, y: 39.5, zLayer: 34 },
  },
  {
    id: "lungs",
    sectionIndex: 2,
    title: "Fuerza Muscular",
    subtitle: "Resistencia semanal",
    fullLabel: "Fuerza Muscular · Defensa contra sarcopenia",
    value: "−10 a −17%",
    unit: "riesgo de mortalidad*",
    secondaryMetric: "BJSM 2022",
    status: "Pilar 02",
    description:
      "Meta-análisis de cohortes (Momma et al., 2022): 30 a 60 minutos semanales de entrenamiento de fuerza se asocian con 10–17% menor riesgo de mortalidad general, cardiovascular y por diabetes.",
    citationLabel: "Ver estudio en PubMed (PMID 35228201)",
    citationUrl: "https://pubmed.ncbi.nlm.nih.gov/35228201/",
    href: "/assessment/longevity",
    position3D: [-0.22, 0.34, 0.22],
    positionSVG: { x: 40.5, y: 34.5, zLayer: 28 },
  },
  {
    id: "cervical",
    sectionIndex: 3,
    title: "Sueño y Sistema Nervioso",
    subtitle: "Ventana 7–8 h y HRV",
    fullLabel: "Sueño y Recuperación · 7–8 h y HRV",
    value: "7–8 h",
    unit: "rango óptimo*",
    secondaryMetric: "Sleep 2010 · >1.3M",
    status: "Pilar 04",
    description:
      "Meta-análisis de más de 1.3 millones de personas (Cappuccio et al., 2010): dormir menos de 6 h (RR 1.12) o más de 9 h (RR 1.30) se asocia con mayor riesgo de mortalidad por todas las causas.",
    citationLabel: "Ver estudio en PubMed (PMID 20469800)",
    citationUrl: "https://pubmed.ncbi.nlm.nih.gov/20469800/",
    href: "/assessment/sleep",
    position3D: [0.0, 0.78, 0.08],
    positionSVG: { x: 50, y: 18.8, zLayer: 18 },
  },
  {
    id: "belly",
    sectionIndex: 3,
    title: "Salud Metabólica",
    subtitle: "Control de grasa central",
    fullLabel: "Salud Metabólica · Cintura y metabolismo",
    value: "72",
    unit: "cohortes analizadas*",
    secondaryMetric: "BMJ 2020",
    status: "Pilar 03",
    description:
      "Revisión sistemática en BMJ (Jayedi et al., 2020) con 72 cohortes prospectivas: la circunferencia de cintura y la adiposidad central se asocian directamente con mortalidad incluso ajustando por IMC.",
    citationLabel: "Ver estudio en PubMed (PMID 32967840)",
    citationUrl: "https://pubmed.ncbi.nlm.nih.gov/32967840/",
    href: "/assessment/nutrition",
    position3D: [0.03, -0.34, 0.22],
    positionSVG: { x: 50.5, y: 63.5, zLayer: 30 },
  },
] as const;

export const ANATOMY_HOTSPOTS_EN: readonly AnatomyHotspot[] = [
  {
    id: "heart",
    sectionIndex: 1,
    title: "Aerobic Capacity",
    subtitle: "VO₂max & heart",
    fullLabel: "Aerobic Capacity · VO₂max & heart",
    value: "5.0×",
    unit: "risk gap*",
    secondaryMetric: "JAMA Netw Open 2018",
    status: "Pillar 01",
    description:
      "In 122,007 adults tested at Cleveland Clinic, low cardiorespiratory fitness carried ~5× higher risk-adjusted mortality vs. elite performers (aHR 5.04; elite vs. low aHR 0.20).",
    citationLabel: "View PubMed study (PMID 30646252)",
    citationUrl: "https://pubmed.ncbi.nlm.nih.gov/30646252/",
    href: "/assessment/recovery",
    position3D: [0.14, 0.24, 0.24],
    positionSVG: { x: 56.5, y: 39.5, zLayer: 34 },
  },
  {
    id: "lungs",
    sectionIndex: 2,
    title: "Muscle Strength",
    subtitle: "Weekly resistance",
    fullLabel: "Muscle Strength · Sarcopenia defense",
    value: "−10 to −17%",
    unit: "mortality risk*",
    secondaryMetric: "BJSM 2022",
    status: "Pillar 02",
    description:
      "Cohort meta-analysis (Momma et al., 2022): 30–60 minutes/week of muscle-strengthening activity associates with 10%–17% lower risk of all-cause mortality, CVD, and diabetes.",
    citationLabel: "View PubMed study (PMID 35228201)",
    citationUrl: "https://pubmed.ncbi.nlm.nih.gov/35228201/",
    href: "/assessment/longevity",
    position3D: [-0.22, 0.34, 0.22],
    positionSVG: { x: 40.5, y: 34.5, zLayer: 28 },
  },
  {
    id: "cervical",
    sectionIndex: 3,
    title: "Sleep & Nervous System",
    subtitle: "7–8 h window & HRV",
    fullLabel: "Sleep & Recovery · 7–8 h & HRV",
    value: "7–8 h",
    unit: "optimal range*",
    secondaryMetric: "Sleep 2010 · >1.3M",
    status: "Pillar 04",
    description:
      "Meta-analysis pooling >1.3M adults (Cappuccio et al., 2010): short sleep (<6 h, RR 1.12) and long sleep (>9 h, RR 1.30) associate with higher all-cause mortality risk.",
    citationLabel: "View PubMed study (PMID 20469800)",
    citationUrl: "https://pubmed.ncbi.nlm.nih.gov/20469800/",
    href: "/assessment/sleep",
    position3D: [0.0, 0.78, 0.08],
    positionSVG: { x: 50, y: 18.8, zLayer: 18 },
  },
  {
    id: "belly",
    sectionIndex: 3,
    title: "Metabolic Health",
    subtitle: "Central fat control",
    fullLabel: "Metabolic Health · Waist & core",
    value: "72",
    unit: "cohorts pooled*",
    secondaryMetric: "BMJ 2020",
    status: "Pillar 03",
    description:
      "BMJ systematic review (Jayedi et al., 2020) across 72 prospective studies: waist circumference and central fatness directly associate with all-cause mortality even after BMI adjustment.",
    citationLabel: "View PubMed study (PMID 32967840)",
    citationUrl: "https://pubmed.ncbi.nlm.nih.gov/32967840/",
    href: "/assessment/nutrition",
    position3D: [0.03, -0.34, 0.22],
    positionSVG: { x: 50.5, y: 63.5, zLayer: 30 },
  },
] as const;

export function getAnatomyHotspots(lang: Language): readonly AnatomyHotspot[] {
  return lang === "en" ? ANATOMY_HOTSPOTS_EN : ANATOMY_HOTSPOTS;
}

export const SECTION_KEYFRAMES: readonly CameraKeyframe[] = [
  {
    id: "section-hero",
    navLabel: "Inicio",
    camDesktop: [-0.72, 0.14, 3.65],
    camMobile: [0.0, 0.18, 4.9],
    lookAtDesktop: [-0.62, 0.08, 0.0],
    lookAtMobile: [0.0, 0.06, 0.0],
    idealRotationY: -0.06,
    svgDesktop: { xPercent: 22, yPercent: 6, scale: 1.08 },
    svgMobile: { xPercent: 6, yPercent: 18, scale: 0.88 },
    activeHotspots: ["cervical", "heart", "belly"],
  },
  {
    id: "section-pillars",
    navLabel: "4 Pilares",
    camDesktop: [0.22, 0.24, 2.08],
    camMobile: [0.1, 0.24, 3.2],
    lookAtDesktop: [-0.1, 0.2, 0.0],
    lookAtMobile: [0.05, 0.2, 0.0],
    idealRotationY: -0.1,
    svgDesktop: { xPercent: 8, yPercent: 12, scale: 1.42 },
    svgMobile: { xPercent: 0, yPercent: 16, scale: 1.08 },
    activeHotspots: ["heart"],
  },
  {
    id: "section-medicine",
    navLabel: "Medicina 3.0",
    camDesktop: [0.0, 0.22, 2.68],
    camMobile: [0.0, 0.22, 3.85],
    lookAtDesktop: [0.0, 0.18, 0.0],
    lookAtMobile: [0.0, 0.18, 0.0],
    idealRotationY: 0.05,
    svgDesktop: { xPercent: 12, yPercent: 6, scale: 1.26 },
    svgMobile: { xPercent: 0, yPercent: 10, scale: 0.96 },
    activeHotspots: ["lungs"],
  },
  {
    id: "section-recovery",
    navLabel: "Recuperación",
    camDesktop: [-0.42, -0.18, 2.88],
    camMobile: [0.0, -0.1, 4.35],
    lookAtDesktop: [-0.36, -0.05, 0.0],
    lookAtMobile: [0.0, -0.06, 0.0],
    idealRotationY: 0.12,
    svgDesktop: { xPercent: 20, yPercent: -4, scale: 1.06 },
    svgMobile: { xPercent: 0, yPercent: 0, scale: 0.88 },
    activeHotspots: ["cervical", "belly"],
  },
] as const;

export function getSectionNavLabels(lang: Language): readonly string[] {
  return lang === "en"
    ? ["Home", "4 Pillars", "Medicine 3.0", "Recovery"]
    : SECTION_KEYFRAMES.map((sec) => sec.navLabel);
}

export function lerpKeyframes(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  const totalSegments = SECTION_KEYFRAMES.length - 1;
  const scaled = clamped * totalSegments;
  const index = Math.min(Math.floor(scaled), totalSegments - 1);
  const tRaw = scaled - index;
  const t = tRaw * tRaw * (3 - 2 * tRaw);

  const a = SECTION_KEYFRAMES[index];
  const b = SECTION_KEYFRAMES[index + 1];

  const lerp = (v1: number, v2: number) => v1 + (v2 - v1) * t;
  const lerpVec3 = (
    v1: readonly [number, number, number],
    v2: readonly [number, number, number]
  ): [number, number, number] => [
    lerp(v1[0], v2[0]),
    lerp(v1[1], v2[1]),
    lerp(v1[2], v2[2]),
  ];

  return {
    camDesktop: lerpVec3(a.camDesktop, b.camDesktop),
    camMobile: lerpVec3(a.camMobile, b.camMobile),
    lookAtDesktop: lerpVec3(a.lookAtDesktop, b.lookAtDesktop),
    lookAtMobile: lerpVec3(a.lookAtMobile, b.lookAtMobile),
    idealRotationY: lerp(a.idealRotationY, b.idealRotationY),
    svgDesktop: {
      xPercent: lerp(a.svgDesktop.xPercent, b.svgDesktop.xPercent),
      yPercent: lerp(a.svgDesktop.yPercent, b.svgDesktop.yPercent),
      scale: lerp(a.svgDesktop.scale, b.svgDesktop.scale),
    },
    svgMobile: {
      xPercent: lerp(a.svgMobile.xPercent, b.svgMobile.xPercent),
      yPercent: lerp(a.svgMobile.yPercent, b.svgMobile.yPercent),
      scale: lerp(a.svgMobile.scale, b.svgMobile.scale),
    },
    activeIndex: Math.round(scaled),
  };
}
