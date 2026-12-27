"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Activity,
  Download,
  ExternalLink,
  Loader2,
  Plus,
  Trash2,
  TrendingDown,
  TrendingUp,
  Upload,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Language } from "@/components/i18n/LanguageProvider";
import { downloadCsvFile, parseCsvText } from "@/lib/csv";
import {
  BIOMARKER_META,
  BIOMARKER_METRICS,
  SCHEMA_LIMITS,
  formatIsoDate,
  getTodayIso,
  type BiomarkerLogRecord,
  type BiomarkerMetric,
} from "@/lib/db-types";

export interface BiomarkerInput {
  metric: BiomarkerMetric;
  value: number;
  recordedDate: string;
  note?: string;
}

interface BiomarkersPanelProps {
  lang: Language;
  biomarkers: BiomarkerLogRecord[];
  onCreate: (input: BiomarkerInput) => Promise<void>;
  onImportBatch: (items: BiomarkerInput[]) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const VALID_METRICS = new Set<string>(BIOMARKER_METRICS);

export function BiomarkersPanel({
  lang,
  biomarkers,
  onCreate,
  onImportBatch,
  onDelete,
}: BiomarkersPanelProps) {
  const isEn = lang === "en";
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [selectedMetric, setSelectedMetric] = useState<BiomarkerMetric>("vo2max");
  const [valueInput, setValueInput] = useState("");
  const [dateInput, setDateInput] = useState(getTodayIso);
  const [noteInput, setNoteInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // CSV import preview state
  const [csvParsed, setCsvParsed] = useState<{
    valid: BiomarkerInput[];
    skipped: number;
    fileName: string;
  } | null>(null);
  const [importing, setImporting] = useState(false);

  const meta = BIOMARKER_META[selectedMetric];

  const metricHistory = useMemo(
    () =>
      biomarkers
        .filter((b) => b.metric === selectedMetric)
        .sort((a, b) => a.recordedDate.localeCompare(b.recordedDate)),
    [biomarkers, selectedMetric]
  );

  const latestByMetric = useMemo(() => {
    const map = new Map<
      BiomarkerMetric,
      { latest: BiomarkerLogRecord; prev?: BiomarkerLogRecord }
    >();
    for (const metric of BIOMARKER_METRICS) {
      const list = biomarkers.filter((b) => b.metric === metric);
      if (list.length > 0) {
        map.set(metric, { latest: list[0], prev: list[1] });
      }
    }
    return map;
  }, [biomarkers]);

  const chartData = useMemo(
    () =>
      metricHistory.map((item) => ({
        date: formatIsoDate(item.recordedDate, lang),
        value: item.value,
      })),
    [metricHistory, lang]
  );

  const chartDomain = useMemo<[number, number]>(() => {
    if (metricHistory.length === 0) return [meta.refLow, meta.refHigh];
    const vals = metricHistory.map((m) => m.value);
    const min = Math.min(...vals, meta.refLow);
    const max = Math.max(...vals, meta.refHigh);
    const pad = Math.max(1, (max - min) * 0.15);
    return [Math.max(0, Math.floor(min - pad)), Math.ceil(max + pad)];
  }, [metricHistory, meta]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(valueInput);
    if (!Number.isFinite(numeric) || numeric <= 0) return;
    setSubmitting(true);
    try {
      await onCreate({
        metric: selectedMetric,
        value: numeric,
        recordedDate: dateInput,
        note: noteInput.trim() || undefined,
      });
      setValueInput("");
      setNoteInput("");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadTemplate = () => {
    downloadCsvFile(
      "hacked-aging-biomarkers-template.csv",
      ["metric", "value", "date", "note"],
      [
        ["vo2max", "43", getTodayIso(), "Watch estimate"],
        ["rhr", "56", getTodayIso(), "Morning baseline"],
        ["apob", "74", getTodayIso(), "Fasted blood panel"],
      ]
    );
  };

  const handleCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const rows = parseCsvText(text);
      if (rows.length === 0) {
        setCsvParsed({ valid: [], skipped: 0, fileName: file.name });
        return;
      }
      const firstCell = (rows[0][0] || "").toLowerCase();
      const startIndex = firstCell === "metric" ? 1 : 0;
      const valid: BiomarkerInput[] = [];
      let skipped = 0;

      for (let i = startIndex; i < rows.length && valid.length < 50; i++) {
        const [rawMetric = "", rawValue = "", rawDate = "", rawNote = ""] = rows[i];
        const metricKey = rawMetric.trim();
        const numVal = Number(rawValue.trim());
        const dateStr = rawDate.trim();
        if (
          VALID_METRICS.has(metricKey) &&
          Number.isFinite(numVal) &&
          numVal >= 0 &&
          numVal <= SCHEMA_LIMITS.maxBiomarkerValue &&
          SCHEMA_LIMITS.dateRegex.test(dateStr)
        ) {
          valid.push({
            metric: metricKey as BiomarkerMetric,
            value: numVal,
            recordedDate: dateStr,
            note: rawNote.trim().slice(0, SCHEMA_LIMITS.maxBiomarkerNote) || undefined,
          });
        } else {
          skipped++;
        }
      }
      setCsvParsed({ valid, skipped, fileName: file.name });
    } finally {
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleConfirmImport = async () => {
    if (!csvParsed || csvParsed.valid.length === 0) return;
    setImporting(true);
    try {
      await onImportBatch(csvParsed.valid);
      setCsvParsed(null);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Metric selector cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {BIOMARKER_METRICS.map((metric) => {
          const info = BIOMARKER_META[metric];
          const entry = latestByMetric.get(metric);
          const active = selectedMetric === metric;
          const delta =
            entry?.prev !== undefined
              ? Number((entry.latest.value - entry.prev.value).toFixed(1))
              : null;
          return (
            <button
              key={metric}
              type="button"
              onClick={() => setSelectedMetric(metric)}
              className={`rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                active
                  ? "border-[#b42c3c] bg-rose-50/60"
                  : "border-stone-200 bg-white hover:border-[#b42c3c]/50"
              }`}
            >
              <p className="text-[11px] font-medium text-[#57534e] truncate">
                {info.label[lang]}
              </p>
              <p className="mt-1 text-xl font-medium text-[#1c1917] tabular-nums">
                {entry ? entry.latest.value : "—"}
                <span className="ml-1 text-[11px] font-normal text-[#78716c]">
                  {info.unit}
                </span>
              </p>
              {delta !== null && delta !== 0 && (
                <p className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] text-[#57534e] tabular-nums">
                  {delta > 0 ? (
                    <TrendingUp className="h-3 w-3 text-[#9f1239]" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-emerald-700" />
                  )}
                  {delta > 0 ? `+${delta}` : delta}
                </p>
              )}
            </button>
          );
        })}
      </div>

      {/* Add form + trend chart with reference band */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div>
            <h2 className="text-base font-medium text-[#1c1917]">
              {isEn ? `Log ${meta.label.en}` : `Registrar ${meta.label.es}`}
            </h2>
            <p className="mt-0.5 text-xs text-[#57534e]">{meta.refLabel[lang]}</p>
            {meta.pmid && (
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/${meta.pmid}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#9f1239] hover:underline"
              >
                {meta.citation} · PMID {meta.pmid}
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? `Value (${meta.unit})` : `Valor (${meta.unit})`}
              </label>
              <input
                type="number"
                step={meta.step}
                min={meta.min}
                max={meta.max}
                required
                placeholder={meta.placeholder}
                value={valueInput}
                onChange={(e) => setValueInput(e.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? "Date" : "Fecha"}
              </label>
              <input
                type="date"
                required
                value={dateInput}
                max={getTodayIso()}
                onChange={(e) => setDateInput(e.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#44403c] mb-1">
              {isEn ? "Context note (optional)" : "Nota de contexto (opcional)"}
            </label>
            <input
              type="text"
              maxLength={SCHEMA_LIMITS.maxBiomarkerNote}
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder={
                isEn ? "e.g. Fasted lab, Apple Watch estimate" : "ej. Ayuno 12 h, reloj inteligente"
              }
              className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-5 py-2.5 text-sm font-medium text-white cursor-pointer disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {isEn ? "Save measurement" : "Guardar registro"}
          </button>

          <p className="text-[11px] leading-relaxed text-[#78716c]">
            {isEn
              ? "Educational tracking only — not medical advice. Always interpret lab values with your physician."
              : "Seguimiento educativo, no diagnóstico médico. Interpreta siempre tus analíticas con tu médico."}
          </p>
        </form>

        <div className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-base font-medium text-[#1c1917]">
                <Activity className="h-4 w-4 text-[#b42c3c]" />
                {isEn ? `${meta.label.en} trend` : `Tendencia de ${meta.label.es}`}
              </h2>
              <p className="text-xs text-[#57534e]">
                {metricHistory.length}{" "}
                {isEn ? "saved reading(s)" : "registro(s) guardado(s)"}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-medium text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {isEn ? "Reference band:" : "Banda de ref.:"} {meta.refLow}–{meta.refHigh}{" "}
              {meta.unit}
            </span>
          </div>

          {chartData.length < 2 ? (
            <div className="mt-6 flex h-52 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-[#fdfbf9] px-6 text-center text-sm text-[#57534e]">
              {isEn
                ? "Add at least 2 entries for this marker to visualize your trend line against the shaded reference band."
                : "Agrega al menos 2 mediciones de este marcador para ver tu tendencia frente a la banda de referencia."}
            </div>
          ) : (
            <div className="mt-5 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="bioFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#b42c3c" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#b42c3c" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#78716c" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#78716c" }} domain={chartDomain} />
                  <ReferenceArea
                    y1={meta.refLow}
                    y2={meta.refHigh}
                    fill="#10b981"
                    fillOpacity={0.12}
                    stroke="#10b981"
                    strokeOpacity={0.25}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      borderColor: "#e7e5e4",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#b42c3c"
                    strokeWidth={2.5}
                    fill="url(#bioFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Wearable / Lab CSV Import */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-medium text-[#1c1917]">
              {isEn ? "Import lab or wearable CSV" : "Importar CSV de analíticas o wearable"}
            </h3>
            <p className="text-xs text-[#57534e]">
              {isEn
                ? "Columns: metric, value, date (YYYY-MM-DD), note · Max 50 rows per import."
                : "Columnas: metric, value, date (YYYY-MM-DD), note · Máx. 50 filas por carga."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#fdfbf9] px-3.5 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              {isEn ? "CSV template" : "Plantilla CSV"}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,text/csv"
              onChange={(e) => void handleCsvFile(e)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1c1917] px-4 py-2 text-xs font-medium text-white hover:bg-[#9f1239] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              {isEn ? "Select CSV file" : "Seleccionar archivo CSV"}
            </button>
          </div>
        </div>

        {csvParsed && (
          <div className="rounded-xl border border-stone-200 bg-[#fdfbf9] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-[#1c1917]">
                {csvParsed.fileName} — {csvParsed.valid.length}{" "}
                {isEn ? "valid row(s)" : "fila(s) válida(s)"}
                {csvParsed.skipped > 0
                  ? ` · ${csvParsed.skipped} ${isEn ? "skipped" : "omitida(s)"}`
                  : ""}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCsvParsed(null)}
                  className="text-[#57534e] hover:text-[#1c1917] cursor-pointer"
                >
                  {isEn ? "Cancel" : "Cancelar"}
                </button>
                <button
                  type="button"
                  disabled={importing || csvParsed.valid.length === 0}
                  onClick={() => void handleConfirmImport()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-4 py-1.5 text-xs font-medium text-white disabled:opacity-50 cursor-pointer"
                >
                  {importing && <Loader2 className="h-3 w-3 animate-spin" />}
                  {isEn ? "Import rows" : "Importar registros"}
                </button>
              </div>
            </div>
            {csvParsed.valid.length > 0 && (
              <p className="text-[11px] text-[#57534e]">
                {csvParsed.valid
                  .slice(0, 5)
                  .map((r) => `${r.metric}: ${r.value} (${r.recordedDate})`)
                  .join(" · ")}
                {csvParsed.valid.length > 5 ? ` · +${csvParsed.valid.length - 5}` : ""}
              </p>
            )}
          </div>
        )}
      </div>

      {/* History table */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
        <h3 className="text-base font-medium text-[#1c1917] mb-3">
          {isEn ? "All logged biomarkers" : "Historial de biomarcadores"}
        </h3>
        {biomarkers.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#57534e]">
            {isEn
              ? "No biomarkers logged yet."
              : "Aún no has registrado biomarcadores."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 text-xs text-[#78716c]">
                <tr>
                  <th className="py-2 pr-4 font-medium">{isEn ? "Marker" : "Marcador"}</th>
                  <th className="py-2 px-3 font-medium">{isEn ? "Value" : "Valor"}</th>
                  <th className="py-2 px-3 font-medium">{isEn ? "Date" : "Fecha"}</th>
                  <th className="py-2 px-3 font-medium">{isEn ? "Note" : "Nota"}</th>
                  <th className="py-2 pl-3 text-right font-medium">{isEn ? "Remove" : "Eliminar"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {biomarkers.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-4 font-medium text-[#1c1917]">
                      {BIOMARKER_META[row.metric]?.label[lang] ?? row.metric}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-[#9f1239] tabular-nums">
                      {row.value} {row.unit}
                    </td>
                    <td className="py-2.5 px-3 text-xs text-[#57534e]">
                      {formatIsoDate(row.recordedDate, lang)}
                    </td>
                    <td className="py-2.5 px-3 text-xs text-[#57534e] max-w-[220px] truncate">
                      {row.note || "—"}
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => void onDelete(row.id)}
                        className="p-1.5 text-[#78716c] hover:text-[#9f1239] cursor-pointer"
                        aria-label={isEn ? "Delete biomarker" : "Eliminar biomarcador"}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
