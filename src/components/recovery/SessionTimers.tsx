"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Wind,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { AddToGoalsButton } from "@/components/dashboard/AddToGoalsButton";

type TimerMode = "breathwork" | "sauna";
type BreathProtocol = "box" | "478" | "coherent";

interface BreathPhase {
  key: "inhale" | "hold" | "exhale" | "holdOut";
  labelEs: string;
  labelEn: string;
  seconds: number;
}

const BREATH_PROTOCOLS: Record<
  BreathProtocol,
  { nameEs: string; nameEn: string; descEs: string; descEn: string; phases: BreathPhase[] }
> = {
  box: {
    nameEs: "Respiración en caja (4-4-4-4)",
    nameEn: "Box breathing (4-4-4-4)",
    descEs: "Equilibra atención y calma antes de entrenar o descansar.",
    descEn: "Balances focus and calm before work, training, or wind-down.",
    phases: [
      { key: "inhale", labelEs: "Inhala", labelEn: "Inhale", seconds: 4 },
      { key: "hold", labelEs: "Sostén", labelEn: "Hold", seconds: 4 },
      { key: "exhale", labelEs: "Exhala", labelEn: "Exhale", seconds: 4 },
      { key: "holdOut", labelEs: "Pausa", labelEn: "Hold", seconds: 4 },
    ],
  },
  "478": {
    nameEs: "Relajación 4-7-8",
    nameEn: "4-7-8 downshift",
    descEs: "Exhalación prolongada ideal para bajar revoluciones por la noche.",
    descEn: "Extended exhale designed for evening parasympathetic downshift.",
    phases: [
      { key: "inhale", labelEs: "Inhala", labelEn: "Inhale", seconds: 4 },
      { key: "hold", labelEs: "Sostén", labelEn: "Hold", seconds: 7 },
      { key: "exhale", labelEs: "Exhala", labelEn: "Exhale", seconds: 8 },
    ],
  },
  coherent: {
    nameEs: "Respiración coherente (5-5)",
    nameEn: "Coherent breathing (5-5)",
    descEs: "Ritmo constante (~6 respiraciones/min) para apoyar HRV y calma.",
    descEn: "Steady ~6 breaths/min pace commonly paired with HRV practice.",
    phases: [
      { key: "inhale", labelEs: "Inhala", labelEn: "Inhale", seconds: 5 },
      { key: "exhale", labelEs: "Exhala", labelEn: "Exhale", seconds: 5 },
    ],
  },
};

const SAUNA_PRESETS = [10, 15, 20, 25];
const STORAGE_KEY = "ha_recovery_timer_sessions";

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

const EMPTY_SESSIONS = { breathwork: 0, sauna: 0 };
let sessionsCacheRaw: string | null = null;
let sessionsCacheVal: { breathwork: number; sauna: number } = EMPTY_SESSIONS;
const sessionListeners = new Set<() => void>();

function subscribeSessions(cb: () => void) {
  sessionListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    sessionListeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getSessionsSnapshot(): { breathwork: number; sauna: number } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === sessionsCacheRaw) return sessionsCacheVal;
    sessionsCacheRaw = raw;
    if (!raw) {
      sessionsCacheVal = EMPTY_SESSIONS;
    } else {
      const parsed = JSON.parse(raw) as { breathwork?: number; sauna?: number };
      sessionsCacheVal = {
        breathwork: Number.isFinite(parsed.breathwork) ? Number(parsed.breathwork) : 0,
        sauna: Number.isFinite(parsed.sauna) ? Number(parsed.sauna) : 0,
      };
    }
    return sessionsCacheVal;
  } catch {
    return EMPTY_SESSIONS;
  }
}

function getSessionsServerSnapshot() {
  return EMPTY_SESSIONS;
}

export function SessionTimers() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [mode, setMode] = useState<TimerMode>("breathwork");
  const sessions = useSyncExternalStore(
    subscribeSessions,
    getSessionsSnapshot,
    getSessionsServerSnapshot
  );

  // Breathwork state
  const [protocol, setProtocol] = useState<BreathProtocol>("box");
  const [breathMinutes, setBreathMinutes] = useState(3);
  const [breathRunning, setBreathRunning] = useState(false);
  const [breathElapsed, setBreathElapsed] = useState(0);
  const [breathDone, setBreathDone] = useState(false);

  // Sauna state
  const [saunaMinutes, setSaunaMinutes] = useState(20);
  const [saunaRunning, setSaunaRunning] = useState(false);
  const [saunaRemaining, setSaunaRemaining] = useState(20 * 60);
  const [saunaDone, setSaunaDone] = useState(false);

  const recordSession = (kind: TimerMode) => {
    const current = getSessionsSnapshot();
    const next = { ...current, [kind]: current[kind] + 1 };
    try {
      const raw = JSON.stringify(next);
      window.localStorage.setItem(STORAGE_KEY, raw);
      sessionsCacheRaw = raw;
      sessionsCacheVal = next;
    } catch {
      sessionsCacheVal = next;
    }
    sessionListeners.forEach((cb) => cb());
  };

  // Breathwork interval
  const breathTotalSec = breathMinutes * 60;
  useEffect(() => {
    if (!breathRunning) return;
    const id = window.setInterval(() => {
      setBreathElapsed((prev) => {
        const next = prev + 1;
        if (next >= breathTotalSec) {
          setBreathRunning(false);
          setBreathDone(true);
          recordSession("breathwork");
          return breathTotalSec;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [breathRunning, breathTotalSec]);

  // Sauna interval
  useEffect(() => {
    if (!saunaRunning) return;
    const id = window.setInterval(() => {
      setSaunaRemaining((prev) => {
        if (prev <= 1) {
          setSaunaRunning(false);
          setSaunaDone(true);
          recordSession("sauna");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [saunaRunning]);

  const breathCfg = BREATH_PROTOCOLS[protocol];
  const breathCycleSec = breathCfg.phases.reduce((sum, p) => sum + p.seconds, 0);
  let breathPos = breathElapsed % breathCycleSec;
  let currentBreathPhase = breathCfg.phases[0];
  let remainingInPhase = breathCfg.phases[0].seconds;
  for (const phase of breathCfg.phases) {
    if (breathPos < phase.seconds) {
      currentBreathPhase = phase;
      remainingInPhase = phase.seconds - breathPos;
      break;
    }
    breathPos -= phase.seconds;
  }
  const breathPhaseInfo = {
    phase: currentBreathPhase,
    remainingInPhase,
    cyclesDone: Math.floor(breathElapsed / breathCycleSec),
  };

  const ringScale = !breathRunning
    ? 1
    : breathPhaseInfo.phase.key === "inhale" || breathPhaseInfo.phase.key === "hold"
      ? 1.18
      : 0.9;

  const saunaTotalSec = saunaMinutes * 60;
  const saunaProgressPct =
    saunaTotalSec > 0
      ? Math.min(100, Math.round(((saunaTotalSec - saunaRemaining) / saunaTotalSec) * 100))
      : 0;

  const resetBreath = (nextProtocol?: BreathProtocol, nextMinutes?: number) => {
    setBreathRunning(false);
    setBreathDone(false);
    setBreathElapsed(0);
    if (nextProtocol) setProtocol(nextProtocol);
    if (nextMinutes !== undefined) setBreathMinutes(nextMinutes);
  };

  const resetSauna = (nextMinutes?: number) => {
    const mins = nextMinutes ?? saunaMinutes;
    setSaunaRunning(false);
    setSaunaDone(false);
    setSaunaMinutes(mins);
    setSaunaRemaining(mins * 60);
  };

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9f1239]">
            {isEn ? "Interactive session timers" : "Temporizadores interactivos"}
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[#1c1917]">
            {isEn ? "Guide your recovery session" : "Guía tu sesión de recuperación"}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("breathwork")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
              mode === "breathwork"
                ? "bg-[#1c1917] text-white"
                : "border border-stone-200 bg-[#fdfbf9] text-[#44403c] hover:border-[#b42c3c]"
            }`}
          >
            <Wind className="h-4 w-4" />
            {isEn ? "Breathwork" : "Respiración"}
          </button>
          <button
            type="button"
            onClick={() => setMode("sauna")}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
              mode === "sauna"
                ? "bg-[#1c1917] text-white"
                : "border border-stone-200 bg-[#fdfbf9] text-[#44403c] hover:border-[#b42c3c]"
            }`}
          >
            <Flame className="h-4 w-4" />
            {isEn ? "Dry Sauna" : "Sauna Seca"}
          </button>
        </div>
      </div>

      {/* BREATHWORK TIMER */}
      {mode === "breathwork" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-medium text-[#44403c]">
                {isEn ? "Cadence pattern" : "Patrón de respiración"}
              </label>
              <div className="grid grid-cols-1 gap-2">
                {(Object.keys(BREATH_PROTOCOLS) as BreathProtocol[]).map((key) => {
                  const cfg = BREATH_PROTOCOLS[key];
                  const active = protocol === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => resetBreath(key)}
                      className={`text-left rounded-xl border px-4 py-3 transition-colors cursor-pointer ${
                        active
                          ? "border-[#b42c3c] bg-rose-50/60"
                          : "border-stone-200 bg-[#fdfbf9] hover:border-stone-300"
                      }`}
                    >
                      <p className="text-sm font-medium text-[#1c1917]">
                        {isEn ? cfg.nameEn : cfg.nameEs}
                      </p>
                      <p className="text-xs text-[#57534e] mt-0.5">
                        {isEn ? cfg.descEn : cfg.descEs}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1.5">
                {isEn ? "Duration" : "Duración"}
              </label>
              <div className="flex flex-wrap gap-2">
                {[2, 3, 5, 10].map((min) => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => resetBreath(undefined, min)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                      breathMinutes === min
                        ? "bg-[#9f1239] text-white"
                        : "border border-stone-200 bg-[#fdfbf9] text-[#44403c] hover:border-[#b42c3c]"
                    }`}
                  >
                    {min} min
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs text-[#57534e]">
              <span>
                {isEn
                  ? `Sessions on this device: ${sessions.breathwork}`
                  : `Sesiones en este dispositivo: ${sessions.breathwork}`}
              </span>
              <AddToGoalsButton
                title={
                  isEn
                    ? `${breathMinutes} min ${BREATH_PROTOCOLS[protocol].nameEn}`
                    : `${breathMinutes} min ${BREATH_PROTOCOLS[protocol].nameEs}`
                }
                pillar="stress"
                targetPerWeek={4}
                variant="subtle"
                labelEs="Guardar como meta"
                labelEn="Save as goal"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl border border-rose-200/80 bg-gradient-to-b from-rose-50/40 to-[#fdfbf9] p-8 space-y-6">
            <div className="relative flex h-44 w-44 items-center justify-center">
              <div
                className="absolute inset-0 rounded-full bg-rose-200/45 transition-transform duration-1000 ease-in-out"
                style={{ transform: `scale(${ringScale})` }}
              />
              <div
                className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border-2 border-[#b42c3c]/40 bg-white shadow-sm transition-transform duration-1000 ease-in-out"
                style={{ transform: `scale(${ringScale})` }}
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9f1239]">
                  {breathDone
                    ? isEn
                      ? "Done"
                      : "Listo"
                    : breathRunning
                      ? isEn
                        ? breathPhaseInfo.phase.labelEn
                        : breathPhaseInfo.phase.labelEs
                      : isEn
                        ? "Ready"
                        : "Listo"}
                </span>
                <span className="mt-1 text-3xl font-light text-[#1c1917] tabular-nums">
                  {breathRunning
                    ? breathPhaseInfo.remainingInPhase
                    : formatClock(breathTotalSec - breathElapsed)}
                </span>
              </div>
            </div>

            <div className="text-center space-y-1">
              <p className="text-sm font-medium text-[#1c1917] tabular-nums">
                {formatClock(breathTotalSec - breathElapsed)}{" "}
                <span className="text-xs font-normal text-[#57534e]">
                  {isEn ? "remaining" : "restantes"} · {breathPhaseInfo.cyclesDone}{" "}
                  {isEn ? "cycles" : "ciclos"}
                </span>
              </p>
              {breathDone && (
                <p className="text-xs font-medium text-emerald-700">
                  {isEn
                    ? "Session complete! Notice how your shoulders and breathing feel."
                    : "¡Sesión completada! Nota la sensación de calma en tus hombros y pulso."}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (breathDone) {
                    setBreathElapsed(0);
                    setBreathDone(false);
                    setBreathRunning(true);
                  } else {
                    setBreathRunning((p) => !p);
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:opacity-95 cursor-pointer"
              >
                {breathRunning ? (
                  <>
                    <Pause className="h-4 w-4" />
                    {isEn ? "Pause" : "Pausar"}
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    {breathElapsed > 0 && !breathDone
                      ? isEn
                        ? "Resume"
                        : "Continuar"
                      : isEn
                        ? "Start session"
                        : "Iniciar sesión"}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => resetBreath()}
                aria-label={isEn ? "Reset timer" : "Reiniciar"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-[#44403c] hover:border-[#b42c3c] hover:text-[#9f1239] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SAUNA TIMER */}
      {mode === "sauna" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1.5">
                {isEn ? "Traditional dry sauna presets" : "Duración recomendada (sauna seca)"}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {SAUNA_PRESETS.map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => resetSauna(mins)}
                    className={`rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                      saunaMinutes === mins
                        ? "border-[#b42c3c] bg-rose-50/60"
                        : "border-stone-200 bg-[#fdfbf9] hover:border-stone-300"
                    }`}
                  >
                    <p className="text-lg font-light text-[#1c1917] tabular-nums">{mins} min</p>
                    <p className="text-[11px] text-[#57534e]">
                      {mins <= 15
                        ? isEn
                          ? "Introductory"
                          : "Introductoria"
                        : mins === 20
                          ? isEn
                            ? "KIHD cohort typical"
                            : "Referencia KIHD"
                          : isEn
                            ? "Experienced"
                            : "Avanzada"}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <p className="rounded-xl border border-stone-200 bg-[#fdfbf9] p-3.5 text-xs leading-relaxed text-[#57534e]">
              {isEn
                ? "Hydrate with electrolytes before and after. Stop immediately if dizzy. Consult your physician if you have cardiovascular conditions."
                : "Hidrátate con electrolitos antes y después. Sal de inmediato si sientes mareo. Consulta a tu médico si tienes patología cardiovascular."}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100 text-xs text-[#57534e]">
              <span>
                {isEn
                  ? `Sessions on this device: ${sessions.sauna}`
                  : `Sesiones en este dispositivo: ${sessions.sauna}`}
              </span>
              <AddToGoalsButton
                title={
                  isEn
                    ? `${saunaMinutes} min dry sauna session`
                    : `Sesión de sauna seca (${saunaMinutes} min)`
                }
                pillar="cardio"
                targetPerWeek={3}
                variant="subtle"
                labelEs="Guardar como meta"
                labelEn="Save as goal"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-2xl border border-rose-200/80 bg-gradient-to-b from-rose-50/40 to-[#fdfbf9] p-8 space-y-6">
            <div className="w-full max-w-sm space-y-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9f1239]">
                {saunaDone
                  ? isEn
                    ? "Session complete"
                    : "Sesión completada"
                  : isEn
                    ? "Countdown"
                    : "Cuenta regresiva"}
              </p>
              <p className="text-6xl font-light text-[#1c1917] tabular-nums tracking-tight">
                {formatClock(saunaRemaining)}
              </p>
              <div className="h-2.5 w-full rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#b42c3c] to-[#881337] transition-all duration-500"
                  style={{ width: `${saunaProgressPct}%` }}
                />
              </div>
              {saunaDone ? (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-emerald-700">
                    {isEn
                      ? "Great work. Cool down gradually and rehydrate."
                      : "Bien hecho. Enfríate gradualmente y rehidrátate."}
                  </p>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9f1239] hover:underline"
                  >
                    {isEn ? "Log in weekly check-in" : "Registrar en check-in semanal"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <p className="text-xs text-[#57534e]">
                  {isEn
                    ? `${saunaProgressPct}% complete · Reference: 80–100 °C dry sauna`
                    : `${saunaProgressPct}% completado · Referencia: 80–100 °C sauna seca`}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (saunaDone) {
                    setSaunaRemaining(saunaMinutes * 60);
                    setSaunaDone(false);
                    setSaunaRunning(true);
                  } else {
                    setSaunaRunning((p) => !p);
                  }
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:opacity-95 cursor-pointer"
              >
                {saunaRunning ? (
                  <>
                    <Pause className="h-4 w-4" />
                    {isEn ? "Pause" : "Pausar"}
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    {saunaRemaining < saunaMinutes * 60 && !saunaDone
                      ? isEn
                        ? "Resume"
                        : "Continuar"
                      : isEn
                        ? "Start sauna timer"
                        : "Iniciar sauna"}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => resetSauna()}
                aria-label={isEn ? "Reset sauna timer" : "Reiniciar"}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-[#44403c] hover:border-[#b42c3c] hover:text-[#9f1239] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
