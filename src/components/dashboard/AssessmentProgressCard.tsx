"use client";

import React, { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Minus, TrendingUp } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Language } from "@/components/i18n/LanguageProvider";
import {
  ASSESSMENT_LABELS,
  formatTimestamp,
  type AssessmentRecord,
  type AssessmentType,
} from "@/lib/db-types";

interface AssessmentProgressCardProps {
  lang: Language;
  assessments: AssessmentRecord[];
}

export function AssessmentProgressCard({
  lang,
  assessments,
}: AssessmentProgressCardProps) {
  const isEn = lang === "en";
  const [selectedType, setSelectedType] = useState<AssessmentType | "all">("all");

  const comparisonRows = useMemo(() => {
    const grouped = new Map<AssessmentType, AssessmentRecord[]>();
    for (const a of assessments) {
      const list = grouped.get(a.type) ?? [];
      list.push(a);
      grouped.set(a.type, list);
    }

    const rows: {
      type: AssessmentType;
      count: number;
      latest: number;
      previous: number | null;
      delta: number | null;
      latestDate: string;
    }[] = [];

    for (const [type, list] of grouped.entries()) {
      const sorted = [...list].sort(
        (a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
      );
      const latest = sorted[0];
      const previous = sorted[1] ?? null;
      rows.push({
        type,
        count: sorted.length,
        latest: latest.totalScore,
        previous: previous ? previous.totalScore : null,
        delta: previous ? latest.totalScore - previous.totalScore : null,
        latestDate: formatTimestamp(latest.createdAt, lang),
      });
    }

    return rows.sort((a, b) => b.count - a.count);
  }, [assessments, lang]);

  const chartData = useMemo(() => {
    const source =
      selectedType === "all"
        ? assessments
        : assessments.filter((a) => a.type === selectedType);
    return [...source]
      .sort((a, b) => (a.createdAt?.toMillis?.() ?? 0) - (b.createdAt?.toMillis?.() ?? 0))
      .slice(-16)
      .map((a, idx) => ({
        label:
          selectedType === "all"
            ? `${ASSESSMENT_LABELS[a.type][lang].slice(0, 3)} ${idx + 1}`
            : formatTimestamp(a.createdAt, lang),
        score: a.totalScore,
        type: ASSESSMENT_LABELS[a.type][lang],
      }));
  }, [assessments, selectedType, lang]);

  if (assessments.length === 0) return null;

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-medium text-[#1c1917]">
            <TrendingUp className="h-4 w-4 text-[#b42c3c]" />
            {isEn ? "Score comparison over time" : "Comparativa de progreso"}
          </h2>
          <p className="text-xs text-[#57534e]">
            {isEn
              ? "Compare your latest score against your previous attempt in each category"
              : "Compara tu último puntaje contra tu intento anterior en cada área"}
          </p>
        </div>

        {comparisonRows.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {(["all", ...comparisonRows.map((r) => r.type)] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedType(t)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                  selectedType === t
                    ? "bg-[#1c1917] text-white"
                    : "border border-stone-200 bg-[#fdfbf9] text-[#57534e] hover:border-[#b42c3c]"
                }`}
              >
                {t === "all"
                  ? isEn
                    ? "All"
                    : "Todas"
                  : ASSESSMENT_LABELS[t][lang]}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Category delta cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {comparisonRows.map((row) => {
          const hasDelta = row.delta !== null;
          const up = (row.delta ?? 0) > 0;
          const down = (row.delta ?? 0) < 0;
          return (
            <div
              key={row.type}
              className="rounded-xl border border-stone-200 bg-[#fdfbf9] p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9f1239]">
                  {ASSESSMENT_LABELS[row.type][lang]}
                </span>
                <span className="text-[11px] text-[#78716c] tabular-nums">
                  {row.count} {row.count === 1 ? (isEn ? "entry" : "vez") : isEn ? "entries" : "veces"}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-light text-[#1c1917] tabular-nums">
                  {row.latest}
                  <span className="ml-0.5 text-xs font-normal text-[#78716c]">/100</span>
                </p>

                {hasDelta ? (
                  <span
                    className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                      up
                        ? "bg-emerald-50 text-emerald-700"
                        : down
                          ? "bg-rose-50 text-[#9f1239]"
                          : "bg-stone-200/70 text-[#57534e]"
                    }`}
                  >
                    {up ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : down ? (
                      <ArrowDownRight className="h-3 w-3" />
                    ) : (
                      <Minus className="h-3 w-3" />
                    )}
                    {up ? `+${row.delta}` : row.delta}
                    {isEn ? " pts" : " pts"}
                  </span>
                ) : (
                  <span className="text-[11px] text-[#78716c]">
                    {isEn ? "Baseline" : "Línea base"}
                  </span>
                )}
              </div>

              <p className="text-[11px] text-[#78716c]">
                {hasDelta
                  ? isEn
                    ? `Prev: ${row.previous}/100 · Latest: ${row.latestDate}`
                    : `Anterior: ${row.previous}/100 · Última: ${row.latestDate}`
                  : row.latestDate}
              </p>
            </div>
          );
        })}
      </div>

      {/* Trend Line Chart when >= 2 points */}
      {chartData.length >= 2 && (
        <div className="h-52 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#78716c" }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#78716c" }} />
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  borderColor: "#e7e5e4",
                  fontSize: "12px",
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                name={isEn ? "Score" : "Puntaje"}
                stroke="#b42c3c"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: "#b42c3c" }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
