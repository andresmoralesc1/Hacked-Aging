"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  HeartPulse,
  RefreshCw,
  Ruler,
  Utensils,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAuth } from "@/components/auth/AuthProvider";
import { AddToGoalsButton } from "@/components/dashboard/AddToGoalsButton";
import { getUserBiomarkers } from "@/lib/db-service";
import type { AgeRange } from "@/lib/db-types";

type CalcTab = "zone2" | "protein" | "whtr";
type ProteinGoal = "maintain" | "strength" | "cut";

const AGE_RANGE_MIDPOINT: Record<AgeRange, number> = {
  under40: 34,
  "40-49": 45,
  "50-59": 55,
  "60-69": 65,
  "70+": 74,
};

export function LongevityCalculators() {
  const { lang } = useLanguage();
  const { user, profile, authReady } = useAuth();
  const isEn = lang === "en";
  const [activeCalc, setActiveCalc] = useState<CalcTab>("zone2");

  // Zone 2 state
  const [age, setAge] = useState(48);
  const [rhr, setRhr] = useState(60);
  const [useRhr, setUseRhr] = useState(true);

  // Protein state
  const [weight, setWeight] = useState(76);
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">("kg");
  const [proteinGoal, setProteinGoal] = useState<ProteinGoal>("strength");
  const [meals, setMeals] = useState(3);

  // WHtR state
  const [waist, setWaist] = useState(86);
  const [height, setHeight] = useState(175);
  const [measureUnit, setMeasureUnit] = useState<"cm" | "in">("cm");

  // Dashboard pre-fill state
  const [syncing, setSyncing] = useState(false);
  const [syncedFields, setSyncedFields] = useState<string[]>([]);
  const autoSyncedRef = useRef(false);

  const syncFromDashboard = useCallback(async () => {
    if (!user) return;
    setSyncing(true);
    try {
      const logs = await getUserBiomarkers(user.uid, 120);
      const updated: string[] = [];

      if (profile?.ageRange) {
        setAge(AGE_RANGE_MIDPOINT[profile.ageRange]);
        updated.push(isEn ? "age" : "edad");
      }

      const latestRhr = logs.find((l) => l.metric === "rhr");
      if (latestRhr && Number.isFinite(latestRhr.value)) {
        setRhr(Math.round(latestRhr.value));
        setUseRhr(true);
        updated.push(isEn ? "resting HR" : "FC reposo");
      }

      const latestWaist = logs.find((l) => l.metric === "waist");
      if (latestWaist && Number.isFinite(latestWaist.value)) {
        setMeasureUnit("cm");
        setWaist(latestWaist.value);
        updated.push(isEn ? "waist" : "cintura");
      }

      setSyncedFields(updated);
    } catch {
      // Keep current manual inputs silently if sync fails
    } finally {
      setSyncing(false);
    }
  }, [user, profile, isEn]);

  useEffect(() => {
    if (!authReady || !user || autoSyncedRef.current) return;
    autoSyncedRef.current = true;
    void syncFromDashboard();
  }, [authReady, user, syncFromDashboard]);

  const zone2 = useMemo(() => {
    const safeAge = Math.max(18, Math.min(95, Number.isFinite(age) ? age : 48));
    const safeRhr = Math.max(35, Math.min(120, Number.isFinite(rhr) ? rhr : 60));
    const hrMax = Math.round(208 - 0.7 * safeAge); // Tanaka formula
    const hrr = Math.max(40, hrMax - safeRhr);
    const karvLow = Math.round(hrr * 0.6 + safeRhr);
    const karvHigh = Math.round(hrr * 0.7 + safeRhr);
    const pctLow = Math.round(hrMax * 0.6);
    const pctHigh = Math.round(hrMax * 0.7);
    const maf = Math.max(95, Math.min(165, 180 - safeAge));
    return {
      hrMax,
      low: useRhr ? karvLow : pctLow,
      high: useRhr ? karvHigh : pctHigh,
      maf,
    };
  }, [age, rhr, useRhr]);

  const protein = useMemo(() => {
    const safeWeight = Math.max(30, Math.min(250, Number.isFinite(weight) ? weight : 76));
    const kg = weightUnit === "kg" ? safeWeight : safeWeight * 0.453592;
    const rangeMap: Record<ProteinGoal, [number, number]> = {
      maintain: [1.2, 1.6],
      strength: [1.6, 2.0],
      cut: [1.8, 2.2],
    };
    const [lowMult, highMult] = rangeMap[proteinGoal];
    const minG = Math.round(kg * lowMult);
    const maxG = Math.round(kg * highMult);
    const perMealMin = Math.round(minG / meals);
    const perMealMax = Math.round(maxG / meals);
    return { minG, maxG, perMealMin, perMealMax, lowMult, highMult, kg: Math.round(kg) };
  }, [weight, weightUnit, proteinGoal, meals]);

  const whtr = useMemo(() => {
    const safeWaist = Math.max(30, Number.isFinite(waist) ? waist : 86);
    const safeHeight = Math.max(100, Number.isFinite(height) ? height : 175);
    const wCm = measureUnit === "cm" ? safeWaist : safeWaist * 2.54;
    const hCm = measureUnit === "cm" ? safeHeight : safeHeight * 2.54;
    const ratio = Number((wCm / hCm).toFixed(2));
    const status =
      ratio < 0.5
        ? {
            label: isEn ? "Healthy central ratio (< 0.50)" : "Relación central saludable (< 0.50)",
            tone: "bg-emerald-50 text-emerald-800 border-emerald-200",
          }
        : ratio < 0.6
          ? {
              label: isEn ? "Increased risk zone (0.50–0.59)" : "Zona de riesgo moderado (0.50–0.59)",
              tone: "bg-amber-50 text-amber-900 border-amber-200",
            }
          : {
              label: isEn ? "Elevated risk zone (≥ 0.60)" : "Zona de riesgo elevado (≥ 0.60)",
              tone: "bg-rose-50 text-[#9f1239] border-rose-200",
            };
    return { ratio, wCm: Math.round(wCm), hCm: Math.round(hCm), status };
  }, [waist, height, measureUnit, isEn]);

  const calcTabs: { id: CalcTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "zone2",
      label: isEn ? "Zone 2 Heart Rate" : "Zona 2 Cardíaca",
      icon: <HeartPulse className="h-4 w-4" />,
    },
    {
      id: "protein",
      label: isEn ? "Daily Protein" : "Proteína Diaria",
      icon: <Utensils className="h-4 w-4" />,
    },
    {
      id: "whtr",
      label: isEn ? "Waist-to-Height" : "Cintura / Estatura",
      icon: <Ruler className="h-4 w-4" />,
    },
  ];

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9f1239]">
            {isEn ? "Interactive calculators" : "Calculadoras interactivas"}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[#1c1917]">
            {isEn ? "Estimate your weekly targets" : "Estima tus rangos prácticos"}
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {calcTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCalc(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                activeCalc === tab.id
                  ? "bg-[#1c1917] text-white"
                  : "border border-stone-200 bg-[#fdfbf9] text-[#44403c] hover:border-[#b42c3c]"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {user && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-rose-200/80 bg-rose-50/40 px-4 py-2.5 text-xs text-[#44403c]">
          <span>
            {syncedFields.length > 0
              ? isEn
                ? `Pre-filled from your dashboard: ${syncedFields.join(", ")}.`
                : `Precargado desde tu panel: ${syncedFields.join(", ")}.`
              : isEn
                ? "Signed in — sync age and latest biomarkers from your dashboard."
                : "Sesión iniciada — sincroniza tu edad y últimos biomarcadores."}
          </span>
          <button
            type="button"
            onClick={() => void syncFromDashboard()}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 font-semibold text-[#9f1239] hover:underline cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
            {isEn ? "Sync from dashboard" : "Sincronizar"}
          </button>
        </div>
      )}

      {/* ZONE 2 CALCULATOR */}
      {activeCalc === "zone2" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? "Age (years)" : "Edad (años)"}
              </label>
              <input
                type="number"
                min={18}
                max={95}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3.5 py-2.5 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <label className="text-xs font-medium text-[#44403c]">
                {isEn ? "Include resting HR (Karvonen)" : "Usar FC en reposo (Karvonen)"}
              </label>
              <button
                type="button"
                onClick={() => setUseRhr((p) => !p)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                  useRhr
                    ? "bg-rose-100 text-[#9f1239]"
                    : "bg-stone-200 text-stone-700"
                }`}
              >
                {useRhr ? (isEn ? "On" : "Activo") : isEn ? "Off" : "Desactivado"}
              </button>
            </div>

            {useRhr && (
              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? "Resting heart rate (bpm)" : "Frecuencia cardíaca en reposo (bpm)"}
                </label>
                <input
                  type="number"
                  min={35}
                  max={120}
                  value={rhr}
                  onChange={(e) => setRhr(Number(e.target.value))}
                  className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3.5 py-2.5 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
                />
              </div>
            )}

            <p className="text-xs leading-relaxed text-[#57534e]">
              {isEn
                ? "Equations provide estimates only. Pair heart rate with the talk test: you should be able to speak short sentences without gasping."
                : "Las ecuaciones son estimaciones. Combina el pulso con el test del habla: deberías poder decir frases cortas sin jadear."}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="sm:col-span-2 rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9f1239]">
                {useRhr
                  ? isEn
                    ? "Estimated Zone 2 (Karvonen HRR)"
                    : "Zona 2 estimada (Karvonen HRR)"
                  : isEn
                    ? "Estimated Zone 2 (60–70% HRmax)"
                    : "Zona 2 estimada (60–70% FCmáx)"}
              </p>
              <p className="mt-2 text-4xl font-light text-[#1c1917] tabular-nums">
                {zone2.low}–{zone2.high}{" "}
                <span className="text-lg font-normal text-[#57534e]">bpm</span>
              </p>
              <p className="mt-2 text-xs text-[#57534e]">
                {isEn
                  ? `Estimated HRmax (Tanaka): ${zone2.hrMax} bpm · Goal: ~150+ min/week`
                  : `FCmáx estimada (Tanaka): ${zone2.hrMax} bpm · Meta: ~150+ min/sem`}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-[#fdfbf9] p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#57534e]">
                  {isEn ? "MAF 180 cap" : "Tope MAF 180"}
                </p>
                <p className="mt-2 text-3xl font-light text-[#1c1917] tabular-nums">
                  {zone2.maf}
                  <span className="ml-1 text-sm text-[#78716c]">bpm</span>
                </p>
              </div>
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/30646252/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#9f1239] hover:underline"
              >
                Mandsager 2018
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="sm:col-span-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#fdfbf9] px-4 py-3 text-xs text-[#44403c]">
              <AddToGoalsButton
                title={
                  isEn
                    ? `45 min Zone 2 (${zone2.low}–${zone2.high} bpm)`
                    : `45 min Zona 2 (${zone2.low}–${zone2.high} bpm)`
                }
                pillar="cardio"
                targetPerWeek={3}
                variant="solid"
                labelEs="Guardar como meta semanal"
                labelEn="Save as weekly goal"
              />
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1 font-semibold text-[#9f1239] hover:underline whitespace-nowrap"
              >
                {isEn ? "Open dashboard" : "Ir a mi panel"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* PROTEIN CALCULATOR */}
      {activeCalc === "protein" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-[#44403c]">
                  {isEn ? "Body weight" : "Peso corporal"}
                </label>
                <div className="inline-flex rounded-full border border-stone-300 bg-[#fdfbf9] p-0.5 text-[11px] font-semibold">
                  {(["kg", "lb"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setWeightUnit(u)}
                      className={`rounded-full px-2.5 py-0.5 cursor-pointer ${
                        weightUnit === u ? "bg-[#1c1917] text-white" : "text-[#57534e]"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="number"
                min={30}
                max={400}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3.5 py-2.5 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? "Primary training goal" : "Objetivo principal"}
              </label>
              <select
                value={proteinGoal}
                onChange={(e) => setProteinGoal(e.target.value as ProteinGoal)}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
              >
                <option value="maintain">
                  {isEn ? "Healthy aging maintenance (1.2–1.6 g/kg)" : "Mantenimiento 40+ (1.2–1.6 g/kg)"}
                </option>
                <option value="strength">
                  {isEn ? "Strength & muscle building (1.6–2.0 g/kg)" : "Fuerza y masa muscular (1.6–2.0 g/kg)"}
                </option>
                <option value="cut">
                  {isEn ? "Fat loss preserving lean mass (1.8–2.2 g/kg)" : "Pérdida de grasa cuidando músculo (1.8–2.2 g/kg)"}
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? `Meals per day (${meals})` : `Comidas al día (${meals})`}
              </label>
              <input
                type="range"
                min={2}
                max={5}
                value={meals}
                onChange={(e) => setMeals(Number(e.target.value))}
                className="w-full accent-[#b42c3c]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9f1239]">
                {isEn
                  ? `Daily target (${protein.lowMult}–${protein.highMult} g/kg)`
                  : `Rango diario (${protein.lowMult}–${protein.highMult} g/kg)`}
              </p>
              <p className="mt-2 text-4xl font-light text-[#1c1917] tabular-nums">
                {protein.minG}–{protein.maxG}{" "}
                <span className="text-lg font-normal text-[#57534e]">g / {isEn ? "day" : "día"}</span>
              </p>
              <p className="mt-2 text-xs text-[#57534e]">
                {isEn
                  ? `Split across ${meals} meals: ~${protein.perMealMin}–${protein.perMealMax} g per meal (reference weight ${protein.kg} kg).`
                  : `Dividido en ${meals} comidas: ~${protein.perMealMin}–${protein.perMealMax} g por comida (peso base ${protein.kg} kg).`}
              </p>
            </div>
            <p className="rounded-xl border border-stone-200 bg-[#fdfbf9] px-4 py-3 text-xs leading-relaxed text-[#57534e]">
              {isEn
                ? "Educational range for healthy adults. If you have chronic kidney disease or metabolic conditions, consult your physician before raising protein intake."
                : "Rango educativo para adultos sanos. Si tienes enfermedad renal o condiciones médicas específicas, consulta a tu médico antes de ajustar tu ingesta."}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#fdfbf9] px-4 py-3 text-xs">
              <AddToGoalsButton
                title={
                  isEn
                    ? `Hit ${protein.minG}–${protein.maxG} g protein daily`
                    : `Alcanzar ${protein.minG}–${protein.maxG} g de proteína/día`
                }
                pillar="nutrition"
                targetPerWeek={7}
                variant="solid"
                labelEs="Guardar como meta semanal"
                labelEn="Save as weekly goal"
              />
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1 font-semibold text-[#9f1239] hover:underline whitespace-nowrap"
              >
                {isEn ? "Open dashboard" : "Ir a mi panel"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* WAIST-TO-HEIGHT RATIO */}
      {activeCalc === "whtr" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#44403c]">
                {isEn ? "Units" : "Unidades"}
              </span>
              <div className="inline-flex rounded-full border border-stone-300 bg-[#fdfbf9] p-0.5 text-[11px] font-semibold">
                {(["cm", "in"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => {
                      if (u === measureUnit) return;
                      if (u === "in") {
                        setWaist(Math.round((waist / 2.54) * 10) / 10);
                        setHeight(Math.round((height / 2.54) * 10) / 10);
                      } else {
                        setWaist(Math.round(waist * 2.54));
                        setHeight(Math.round(height * 2.54));
                      }
                      setMeasureUnit(u);
                    }}
                    className={`rounded-full px-2.5 py-0.5 cursor-pointer ${
                      measureUnit === u ? "bg-[#1c1917] text-white" : "text-[#57534e]"
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? `Waist (${measureUnit})` : `Cintura (${measureUnit})`}
                </label>
                <input
                  type="number"
                  step={0.5}
                  min={20}
                  max={220}
                  value={waist}
                  onChange={(e) => setWaist(Number(e.target.value))}
                  className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3.5 py-2.5 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? `Height (${measureUnit})` : `Estatura (${measureUnit})`}
                </label>
                <input
                  type="number"
                  step={0.5}
                  min={40}
                  max={250}
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3.5 py-2.5 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#57534e]">
              {isEn
                ? "Measure waist at the midpoint between your lowest rib and hip bone after a normal exhale."
                : "Mide tu cintura en el punto medio entre la última costilla y la cadera, tras una exhalación normal."}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            <div className="rounded-2xl border border-stone-200 bg-[#fdfbf9] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#57534e]">
                  {isEn ? "Waist-to-height ratio" : "Relación cintura / estatura"}
                </p>
                <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${whtr.status.tone}`}>
                  {whtr.status.label}
                </span>
              </div>
              <p className="text-4xl font-light text-[#1c1917] tabular-nums">
                {whtr.ratio}
              </p>
              <p className="text-xs text-[#57534e]">
                {isEn
                  ? `Rule of thumb: keep waist less than half your height (< ${Math.round(whtr.hCm * 0.5)} cm).`
                  : `Regla práctica: mantener la cintura por debajo de la mitad de tu estatura (< ${Math.round(whtr.hCm * 0.5)} cm).`}
              </p>
              <a
                href="https://pubmed.ncbi.nlm.nih.gov/32967840/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#9f1239] hover:underline"
              >
                Jayedi et al., BMJ 2020 · PMID 32967840
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#fdfbf9] px-4 py-3 text-xs">
              <AddToGoalsButton
                title={
                  isEn
                    ? `Track waist < ${Math.round(whtr.hCm * 0.5)} cm (WHtR < 0.50)`
                    : `Seguir cintura < ${Math.round(whtr.hCm * 0.5)} cm (ICE < 0.50)`
                }
                pillar="metabolism"
                targetPerWeek={1}
                variant="solid"
                labelEs="Guardar como meta semanal"
                labelEn="Save as weekly goal"
              />
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1 font-semibold text-[#9f1239] hover:underline whitespace-nowrap"
              >
                {isEn ? "Open dashboard" : "Ir a mi panel"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
