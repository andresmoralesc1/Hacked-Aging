import type { Timestamp } from "firebase/firestore";
import type { Language } from "@/components/i18n/LanguageProvider";

export type UserRole = "user" | "admin";
export type UserStatus = "active" | "suspended" | "invited";
export type AgeRange = "under40" | "40-49" | "50-59" | "60-69" | "70+";
export type FocusGoal =
  | "energy"
  | "strength"
  | "sleep"
  | "metabolism"
  | "stress"
  | "longevity";
export type AssessmentType =
  | "longevity"
  | "recovery"
  | "sleep"
  | "nutrition"
  | "stress";
export type PillarId =
  | "cardio"
  | "strength"
  | "metabolism"
  | "sleep"
  | "stress"
  | "nutrition";
export type GoalStatus = "active" | "completed";
export type LeadStatus = "new" | "contacted" | "converted";
export type ContactStatus = "new" | "replied" | "archived";
export type BiomarkerMetric =
  | "apob"
  | "hba1c"
  | "glucose"
  | "vo2max"
  | "hrv"
  | "rhr"
  | "waist"
  | "grip"
  | "sleepHours"
  | "vitaminD";

// Blueprint-synced validation boundaries
export const SCHEMA_LIMITS = {
  idRegex: /^[a-zA-Z0-9_\-]+$/,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  dateRegex: /^\d{4}-\d{2}-\d{2}$/,
  maxId: 128,
  maxEmail: 254,
  maxDisplayName: 100,
  maxPhotoUrl: 500,
  maxGoalTitle: 120,
  maxContactName: 120,
  maxContactMessage: 2000,
  maxAdminNote: 500,
  maxAnswers: 20,
  maxCategories: 10,
  maxBiomarkerValue: 1000,
  maxBiomarkerUnit: 20,
  maxBiomarkerNote: 200,
  maxCheckinNote: 280,
  maxZone2Minutes: 600,
  maxSessionsPerWeek: 7,
  maxSleepHours: 14,
} as const;

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  preferredLang: Language;
  ageRange?: AgeRange;
  focusGoal?: FocusGoal;
  status: UserStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface AssessmentRecord {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  type: AssessmentType;
  totalScore: number;
  categoryScores: Record<string, number>;
  answers: number[];
  lang: Language;
  createdAt?: Timestamp | null;
}

export interface UserGoalRecord {
  id: string;
  userId: string;
  title: string;
  pillar: PillarId;
  targetPerWeek: number;
  completedThisWeek: number;
  status: GoalStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface BiomarkerLogRecord {
  id: string;
  userId: string;
  metric: BiomarkerMetric;
  value: number;
  unit: string;
  note?: string;
  recordedDate: string;
  createdAt?: Timestamp | null;
}

export interface WeeklyCheckinRecord {
  id: string;
  userId: string;
  weekStart: string;
  zone2Minutes: number;
  strengthSessions: number;
  avgSleepHours: number;
  saunaSessions: number;
  energyRating: number;
  stressRating: number;
  note?: string;
  createdAt?: Timestamp | null;
}

export interface LeadRecord {
  id: string;
  email: string;
  assessmentType: AssessmentType;
  totalScore: number;
  lang: Language;
  status: LeadStatus;
  createdAt?: Timestamp | null;
}

export interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  lang: Language;
  status: ContactStatus;
  adminNote?: string;
  createdAt?: Timestamp | null;
}

export interface BiomarkerMeta {
  label: { es: string; en: string };
  unit: string;
  step: number;
  min: number;
  max: number;
  direction: "lower" | "higher" | "range";
  refLabel: { es: string; en: string };
  refLow: number;
  refHigh: number;
  pmid?: string;
  citation?: string;
  pillar: PillarId;
  placeholder: string;
}

export const BIOMARKER_METRICS: BiomarkerMetric[] = [
  "apob",
  "hba1c",
  "glucose",
  "vo2max",
  "hrv",
  "rhr",
  "waist",
  "grip",
  "sleepHours",
  "vitaminD",
];

export const BIOMARKER_META: Record<BiomarkerMetric, BiomarkerMeta> = {
  apob: {
    label: { es: "ApoB", en: "ApoB" },
    unit: "mg/dL",
    step: 1,
    min: 10,
    max: 400,
    direction: "lower",
    refLabel: { es: "Referencia preventiva: < 80 mg/dL", en: "Preventive ref: < 80 mg/dL" },
    refLow: 40,
    refHigh: 80,
    pillar: "metabolism",
    placeholder: "72",
  },
  hba1c: {
    label: { es: "HbA1c", en: "HbA1c" },
    unit: "%",
    step: 0.1,
    min: 3,
    max: 15,
    direction: "lower",
    refLabel: { es: "Rango normal: < 5.7%", en: "Normal range: < 5.7%" },
    refLow: 4.5,
    refHigh: 5.4,
    pillar: "metabolism",
    placeholder: "5.2",
  },
  glucose: {
    label: { es: "Glucosa en ayunas", en: "Fasting glucose" },
    unit: "mg/dL",
    step: 1,
    min: 40,
    max: 400,
    direction: "lower",
    refLabel: { es: "Referencia: 70–99 mg/dL", en: "Reference: 70–99 mg/dL" },
    refLow: 70,
    refHigh: 95,
    pillar: "metabolism",
    placeholder: "86",
  },
  vo2max: {
    label: { es: "VO₂max", en: "VO₂max" },
    unit: "mL/kg/min",
    step: 0.5,
    min: 10,
    max: 90,
    direction: "higher",
    refLabel: { es: "Mayor capacidad = menor riesgo (Mandsager 2018)", en: "Higher fitness = lower risk (Mandsager 2018)" },
    refLow: 38,
    refHigh: 65,
    pmid: "30646252",
    citation: "Mandsager et al., JAMA Netw Open 2018",
    pillar: "cardio",
    placeholder: "42",
  },
  hrv: {
    label: { es: "HRV (RMSSD)", en: "HRV (RMSSD)" },
    unit: "ms",
    step: 1,
    min: 5,
    max: 250,
    direction: "higher",
    refLabel: { es: "Comparar contra tu propia línea base (Jarczok 2022)", en: "Track against your personal baseline (Jarczok 2022)" },
    refLow: 35,
    refHigh: 120,
    pmid: "36243195",
    citation: "Jarczok et al., Neurosci Biobehav Rev 2022",
    pillar: "stress",
    placeholder: "48",
  },
  rhr: {
    label: { es: "FC en reposo (RHR)", en: "Resting HR (RHR)" },
    unit: "bpm",
    step: 1,
    min: 30,
    max: 140,
    direction: "lower",
    refLabel: { es: "Adulto activo: ~45–65 bpm", en: "Active adult: ~45–65 bpm" },
    refLow: 45,
    refHigh: 65,
    pillar: "cardio",
    placeholder: "58",
  },
  waist: {
    label: { es: "Cintura", en: "Waist circumference" },
    unit: "cm",
    step: 0.5,
    min: 40,
    max: 200,
    direction: "lower",
    refLabel: { es: "Referencia general: < 94 cm (H) / < 80 cm (M)", en: "General ref: < 94 cm (M) / < 80 cm (F)" },
    refLow: 60,
    refHigh: 94,
    pmid: "32967840",
    citation: "Jayedi et al., BMJ 2020",
    pillar: "metabolism",
    placeholder: "86",
  },
  grip: {
    label: { es: "Fuerza de agarre", en: "Grip strength" },
    unit: "kg",
    step: 0.5,
    min: 5,
    max: 120,
    direction: "higher",
    refLabel: { es: "Indicador práctico de fuerza global en mayores de 40", en: "Practical proxy for overall strength after 40" },
    refLow: 30,
    refHigh: 65,
    pillar: "strength",
    placeholder: "44",
  },
  sleepHours: {
    label: { es: "Sueño promedio", en: "Avg sleep" },
    unit: "h",
    step: 0.1,
    min: 2,
    max: 14,
    direction: "range",
    refLabel: { es: "Curva en U óptima: 7–8.5 h (Cappuccio 2010)", en: "Optimal U-curve: 7–8.5 h (Cappuccio 2010)" },
    refLow: 7,
    refHigh: 8.5,
    pmid: "20469800",
    citation: "Cappuccio et al., Sleep 2010",
    pillar: "sleep",
    placeholder: "7.5",
  },
  vitaminD: {
    label: { es: "Vitamina D (25-OH)", en: "Vitamin D (25-OH)" },
    unit: "ng/mL",
    step: 1,
    min: 5,
    max: 150,
    direction: "range",
    refLabel: { es: "Referencia habitual: 30–60 ng/mL", en: "Common ref: 30–60 ng/mL" },
    refLow: 30,
    refHigh: 60,
    pillar: "nutrition",
    placeholder: "42",
  },
};

export const ASSESSMENT_LABELS: Record<AssessmentType, { es: string; en: string }> = {
  longevity: { es: "Longevidad", en: "Longevity" },
  recovery: { es: "Recuperación", en: "Recovery" },
  sleep: { es: "Sueño", en: "Sleep" },
  nutrition: { es: "Nutrición", en: "Nutrition" },
  stress: { es: "Estrés", en: "Stress" },
};

export const CATEGORY_ID_LABELS: Record<string, { es: string; en: string }> = {
  exercise: { es: "Ejercicio", en: "Exercise" },
  nutrition: { es: "Nutrición", en: "Nutrition" },
  sleep: { es: "Sueño", en: "Sleep" },
  social: { es: "Social", en: "Social" },
  stress: { es: "Estrés", en: "Stress" },
  physical: { es: "Recuperación física", en: "Physical recovery" },
  mental: { es: "Recuperación mental", en: "Mental recovery" },
  duration: { es: "Duración", en: "Duration" },
  consistency: { es: "Consistencia", en: "Consistency" },
  quality: { es: "Calidad", en: "Quality" },
  environment: { es: "Ambiente", en: "Environment" },
  dietQuality: { es: "Calidad de dieta", en: "Diet quality" },
  eatingHabits: { es: "Hábitos al comer", en: "Eating habits" },
  hydration: { es: "Hidratación", en: "Hydration" },
  supplements: { es: "Suplementación", en: "Supplementation" },
  level: { es: "Nivel de estrés", en: "Stress level" },
  coping: { es: "Afrontamiento", en: "Coping" },
  balance: { es: "Equilibrio", en: "Balance" },
};

export const PILLAR_LABELS: Record<PillarId, { es: string; en: string }> = {
  cardio: { es: "Cardio / VO₂max", en: "Cardio / VO₂max" },
  strength: { es: "Fuerza", en: "Strength" },
  metabolism: { es: "Metabolismo", en: "Metabolism" },
  sleep: { es: "Sueño", en: "Sleep" },
  stress: { es: "Estrés / HRV", en: "Stress / HRV" },
  nutrition: { es: "Nutrición", en: "Nutrition" },
};

export const FOCUS_GOAL_LABELS: Record<FocusGoal, { es: string; en: string }> = {
  energy: { es: "Energía diaria", en: "Daily energy" },
  strength: { es: "Fuerza y músculo", en: "Strength & muscle" },
  sleep: { es: "Sueño profundo", en: "Deep sleep" },
  metabolism: { es: "Salud metabólica", en: "Metabolic health" },
  stress: { es: "Estrés y recuperación", en: "Stress & recovery" },
  longevity: { es: "Longevidad integral", en: "Holistic longevity" },
};

export const AGE_RANGE_LABELS: Record<AgeRange, string> = {
  under40: "< 40",
  "40-49": "40–49",
  "50-59": "50–59",
  "60-69": "60–69",
  "70+": "70+",
};

export function formatTimestamp(
  ts: Timestamp | null | undefined,
  lang: Language
): string {
  if (!ts || typeof ts.toDate !== "function") return "—";
  try {
    return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(ts.toDate());
  } catch {
    return "—";
  }
}

export function formatIsoDate(dateStr: string, lang: Language): string {
  if (!SCHEMA_LIMITS.dateRegex.test(dateStr)) return dateStr || "—";
  try {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(dt);
  } catch {
    return dateStr;
  }
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getCurrentWeekStartIso(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday start
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  const y = monday.getFullYear();
  const m = String(monday.getMonth() + 1).padStart(2, "0");
  const d = String(monday.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
