import type { Language } from "@/components/i18n/LanguageProvider";
import {
  BIOMARKER_META,
  CATEGORY_ID_LABELS,
  type AssessmentRecord,
  type BiomarkerLogRecord,
  type BiomarkerMetric,
  type FocusGoal,
  type PillarId,
  type UserProfile,
  type WeeklyCheckinRecord,
} from "@/lib/db-types";

export interface ActionPlanItem {
  id: string;
  pillar: PillarId;
  priority: "high" | "medium";
  title: string;
  reason: string;
  href: string;
  linkLabel: string;
  suggestedGoalTitle: string;
  suggestedTargetPerWeek: number;
}

const FOCUS_TO_ACTION: Record<
  FocusGoal,
  {
    pillar: PillarId;
    title: { es: string; en: string };
    reason: { es: string; en: string };
    href: string;
    linkLabel: { es: string; en: string };
    goalTitle: { es: string; en: string };
    target: number;
  }
> = {
  energy: {
    pillar: "cardio",
    title: {
      es: "Base aeróbica de Zona 2",
      en: "Zone 2 aerobic base",
    },
    reason: {
      es: "Tu enfoque principal es energía diaria: acumular trabajo aeróbico suave apoya la función mitocondrial.",
      en: "Your primary focus is daily energy: steady aerobic volume supports mitochondrial capacity.",
    },
    href: "/protocols",
    linkLabel: { es: "Ver protocolo cardio", en: "View cardio protocol" },
    goalTitle: { es: "45 min en Zona 2", en: "45 min Zone 2 session" },
    target: 3,
  },
  strength: {
    pillar: "strength",
    title: {
      es: "Fuerza progresiva compuesta",
      en: "Progressive compound strength",
    },
    reason: {
      es: "Priorizaste fuerza y músculo: el entrenamiento de resistencia protege independencia y masa magra.",
      en: "You prioritized strength & muscle: resistance training protects lean mass and functional capacity.",
    },
    href: "/protocols",
    linkLabel: { es: "Ver protocolo de fuerza", en: "View strength protocol" },
    goalTitle: { es: "Sesión de fuerza completa", en: "Full-body strength session" },
    target: 3,
  },
  sleep: {
    pillar: "sleep",
    title: {
      es: "Regularidad y ventana de sueño (7–8 h)",
      en: "Sleep regularity & 7–8h window",
    },
    reason: {
      es: "Tu enfoque es sueño profundo: mantener horarios consistentes reduce la variabilidad circadiana.",
      en: "Your focus is deep sleep: consistent wake/sleep windows stabilize circadian rhythm.",
    },
    href: "/protocols",
    linkLabel: { es: "Ver protocolo de sueño", en: "View sleep protocol" },
    goalTitle: { es: "Dormir 7–8 h con hora fija", en: "7–8h sleep on fixed schedule" },
    target: 5,
  },
  metabolism: {
    pillar: "metabolism",
    title: {
      es: "Caminatas post-comida y fibra diaria",
      en: "Post-meal walks & daily fiber",
    },
    reason: {
      es: "Enfoque metabólico: caminar 10–15 min tras comidas apoya el control glucémico y la cintura.",
      en: "Metabolic focus: 10–15 min walks after meals help smooth glucose response and waist trends.",
    },
    href: "/protocols",
    linkLabel: { es: "Ver pilares metabólicos", en: "View metabolic pillars" },
    goalTitle: { es: "Caminata 15 min tras comida", en: "15 min post-meal walk" },
    target: 5,
  },
  stress: {
    pillar: "stress",
    title: {
      es: "Recuperación térmica o respiración guiada",
      en: "Thermal recovery or guided breathwork",
    },
    reason: {
      es: "Priorizaste estrés y recuperación: pausas activas ayudan a sostener el tono autonómico (HRV).",
      en: "You prioritized stress & recovery: deliberate recovery supports autonomic balance (HRV).",
    },
    href: "/recovery",
    linkLabel: { es: "Abrir laboratorio de recuperación", en: "Open recovery lab" },
    goalTitle: { es: "10 min respiración o sauna", en: "10 min breathwork or sauna" },
    target: 3,
  },
  longevity: {
    pillar: "cardio",
    title: {
      es: "Bloque semanal de longevidad (Zona 2 + fuerza)",
      en: "Weekly longevity block (Zone 2 + strength)",
    },
    reason: {
      es: "Combinar capacidad aeróbica y fuerza ofrece el respaldo observacional más sólido en adultos 40+.",
      en: "Combining aerobic capacity and strength has the strongest observational backing for 40+ adults.",
    },
    href: "/research",
    linkLabel: { es: "Revisar evidencia PubMed", en: "Review PubMed evidence" },
    goalTitle: { es: "45 min Zona 2 o fuerza", en: "45 min Zone 2 or strength" },
    target: 4,
  },
};

function categoryToPillar(catId: string): PillarId {
  if (catId === "exercise" || catId === "physical") return "cardio";
  if (catId === "sleep" || catId === "duration" || catId === "quality" || catId === "consistency" || catId === "environment") {
    return "sleep";
  }
  if (catId === "nutrition" || catId === "dietQuality" || catId === "eatingHabits" || catId === "hydration" || catId === "supplements") {
    return "nutrition";
  }
  if (catId === "stress" || catId === "mental" || catId === "level" || catId === "coping" || catId === "balance") {
    return "stress";
  }
  return "metabolism";
}

export function buildActionPlan(params: {
  profile: UserProfile | null;
  assessments: AssessmentRecord[];
  biomarkers: BiomarkerLogRecord[];
  checkins: WeeklyCheckinRecord[];
  lang: Language;
}): ActionPlanItem[] {
  const { profile, assessments, biomarkers, checkins, lang } = params;
  const isEn = lang === "en";
  const items: ActionPlanItem[] = [];
  const usedIds = new Set<string>();

  const pushUnique = (item: ActionPlanItem) => {
    if (usedIds.has(item.id) || items.length >= 4) return;
    usedIds.add(item.id);
    items.push(item);
  };

  // 1. Weakest area from latest assessment
  const latestAssessment = assessments[0];
  if (latestAssessment?.categoryScores) {
    const sorted = Object.entries(latestAssessment.categoryScores).sort(
      ([, a], [, b]) => a - b
    );
    const [weakestId, weakestScore] = sorted[0] ?? [];
    if (weakestId && weakestScore < 75) {
      const catLabel = CATEGORY_ID_LABELS[weakestId]?.[lang] ?? weakestId;
      const pillar = categoryToPillar(weakestId);
      pushUnique({
        id: `asmt-${weakestId}`,
        pillar,
        priority: weakestScore < 55 ? "high" : "medium",
        title: isEn
          ? `Strengthen ${catLabel.toLowerCase()} (${weakestScore}%)`
          : `Reforzar ${catLabel.toLowerCase()} (${weakestScore}%)`,
        reason: isEn
          ? `This was the lowest area in your latest assessment. Small weekly reps lift the biggest gap first.`
          : `Fue tu área más baja en la última evaluación. Pequeñas repeticiones semanales cierran antes la brecha.`,
        href: pillar === "stress" ? "/recovery" : "/protocols",
        linkLabel: isEn ? "Open practical guide" : "Abrir guía práctica",
        suggestedGoalTitle: isEn
          ? `Daily focus: ${catLabel}`
          : `Enfoque diario: ${catLabel}`,
        suggestedTargetPerWeek: 4,
      });
    }
  }

  // 2. Latest out-of-reference biomarker
  const latestByMetric = new Map<BiomarkerMetric, BiomarkerLogRecord>();
  for (const log of biomarkers) {
    if (!latestByMetric.has(log.metric)) {
      latestByMetric.set(log.metric, log);
    }
  }

  for (const [metric, log] of latestByMetric.entries()) {
    const meta = BIOMARKER_META[metric];
    const aboveHigh = meta.direction === "lower" && log.value > meta.refHigh;
    const belowLow = meta.direction === "higher" && log.value < meta.refLow;
    const outRange =
      meta.direction === "range" &&
      (log.value < meta.refLow || log.value > meta.refHigh);

    if (aboveHigh || belowLow || outRange) {
      const label = meta.label[lang];
      pushUnique({
        id: `bio-${metric}`,
        pillar: meta.pillar,
        priority: "high",
        title: isEn
          ? `Review ${label} (${log.value} ${log.unit})`
          : `Revisar ${label} (${log.value} ${log.unit})`,
        reason: isEn
          ? `Latest entry is outside the educational reference (${meta.refLabel.en}). Discuss trends with your clinician.`
          : `Tu último registro está fuera de la referencia educativa (${meta.refLabel.es}). Comenta tendencias con tu médico.`,
        href: meta.pmid
          ? `https://pubmed.ncbi.nlm.nih.gov/${meta.pmid}/`
          : "/research",
        linkLabel: meta.pmid
          ? isEn
            ? "View PubMed study"
            : "Ver estudio en PubMed"
          : isEn
            ? "View science library"
            : "Ver biblioteca científica",
        suggestedGoalTitle: isEn
          ? `Support ${label} protocol`
          : `Protocolo de apoyo para ${label}`,
        suggestedTargetPerWeek: 3,
      });
      break;
    }
  }

  // 3. Weekly check-in adherence signals
  const latestCheckin = checkins[0];
  if (latestCheckin) {
    if (latestCheckin.zone2Minutes < 120) {
      pushUnique({
        id: "chk-zone2",
        pillar: "cardio",
        priority: "medium",
        title: isEn
          ? `Build Zone 2 volume (${latestCheckin.zone2Minutes}/150 min)`
          : `Subir volumen Zona 2 (${latestCheckin.zone2Minutes}/150 min)`,
        reason: isEn
          ? "Your last check-in was below 120 min/week of moderate aerobic training."
          : "Tu último check-in quedó por debajo de 120 min/semana de trabajo aeróbico moderado.",
        href: "/protocols",
        linkLabel: isEn ? "See Zone 2 guide" : "Ver guía Zona 2",
        suggestedGoalTitle: isEn ? "40 min Zone 2 walk/ride" : "40 min caminata o bici Zona 2",
        suggestedTargetPerWeek: 3,
      });
    } else if (latestCheckin.strengthSessions < 2) {
      pushUnique({
        id: "chk-strength",
        pillar: "strength",
        priority: "medium",
        title: isEn
          ? `Add resistance training (${latestCheckin.strengthSessions}/3 wk)`
          : `Sumar entrenamiento de fuerza (${latestCheckin.strengthSessions}/3 sem)`,
        reason: isEn
          ? "Aiming for 2–3 weekly strength sessions helps preserve muscle mass after 40."
          : "Apuntar a 2–3 sesiones semanales ayuda a preservar masa muscular después de los 40.",
        href: "/protocols",
        linkLabel: isEn ? "See strength guide" : "Ver guía de fuerza",
        suggestedGoalTitle: isEn ? "Strength training session" : "Sesión de entrenamiento de fuerza",
        suggestedTargetPerWeek: 3,
      });
    } else if (latestCheckin.avgSleepHours < 7 || latestCheckin.avgSleepHours > 9) {
      pushUnique({
        id: "chk-sleep",
        pillar: "sleep",
        priority: "high",
        title: isEn
          ? `Anchor sleep window (${latestCheckin.avgSleepHours} h/night)`
          : `Ajustar ventana de sueño (${latestCheckin.avgSleepHours} h/noche)`,
        reason: isEn
          ? "Observational studies show a U-shaped curve favoring 7–8.5 h of regular nightly sleep."
          : "Los estudios observacionales muestran una curva en U que favorece 7–8.5 h regulares.",
        href: "/protocols",
        linkLabel: isEn ? "See sleep protocol" : "Ver protocolo de sueño",
        suggestedGoalTitle: isEn ? "Consistent lights-out routine" : "Rutina fija para dormir",
        suggestedTargetPerWeek: 5,
      });
    }
  }

  // 4. Primary focus goal fallback / anchor
  const focus: FocusGoal = profile?.focusGoal ?? "longevity";
  const focusCfg = FOCUS_TO_ACTION[focus];
  pushUnique({
    id: `focus-${focus}`,
    pillar: focusCfg.pillar,
    priority: "medium",
    title: focusCfg.title[lang],
    reason: focusCfg.reason[lang],
    href: focusCfg.href,
    linkLabel: focusCfg.linkLabel[lang],
    suggestedGoalTitle: focusCfg.goalTitle[lang],
    suggestedTargetPerWeek: focusCfg.target,
  });

  // 5. If user has no biomarkers yet, prompt educational baseline tracking
  if (biomarkers.length === 0 && items.length < 4) {
    pushUnique({
      id: "onboard-bio",
      pillar: "metabolism",
      priority: "medium",
      title: isEn
        ? "Log your first baseline marker"
        : "Registra tu primer biomarcador base",
      reason: isEn
        ? "Adding VO₂max, resting HR, waist, or recent labs turns this dashboard into a real trend log."
        : "Agregar VO₂max, RHR, cintura o análisis recientes convierte tu panel en un registro real.",
      href: "/research",
      linkLabel: isEn ? "Which markers matter?" : "¿Qué marcadores importan?",
      suggestedGoalTitle: isEn ? "Measure resting HR / waist" : "Medir FC en reposo / cintura",
      suggestedTargetPerWeek: 1,
    });
  }

  return items;
}
