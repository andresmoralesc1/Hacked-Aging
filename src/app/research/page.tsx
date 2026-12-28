"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bookmark,
  BookOpen,
  CheckCircle,
  ExternalLink,
  Search,
  Shield,
} from "lucide-react";
import MedicalDisclaimer from "@/components/ui/medical-disclaimer";
import Link from "next/link";
import { SCIENTIFIC_STUDIES } from "@/data/evidence";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const BOOKMARKS_KEY = "ha_research_bookmarks";

const COPY = {
  es: {
    eyebrow: "Evidencia científica verificable",
    title1: "Fuentes y estudios en",
    title2: "PubMed",
    sub: "Cada pilar y recomendación en Hacked Aging enlaza directamente a literatura revisada por pares con enlaces verificables a PubMed y DOI.",
    meta1: `${SCIENTIFIC_STUDIES.length} estudios verificados`,
    meta2: "Enlaces directos a PubMed y DOI",
    meta3: "Actualización continua",
    searchPlaceholder: "Buscar por tema, autor, revista o PMID...",
    searchAria: "Buscar estudios científicos",
    clear: "Limpiar",
    allCategories: "Todas",
    savedOnly: "Guardados",
    saveStudy: "Guardar estudio",
    savedStudy: "Guardado",
    empty: (q: string) =>
      q
        ? `No encontramos estudios que coincidan con "${q}".`
        : "Aún no has guardado estudios. Pulsa el marcador en cualquier ficha.",
    findingsLabel: "Hallazgos principales",
    viewPubmed: "Abrir en PubMed",
    viewDoi: "DOI",
    ctaTitle: "Lleva la evidencia a tu rutina diaria",
    ctaSub: "Evalúa tus hábitos actuales sin crear cuenta y enfócate en el pilar de mayor impacto.",
    ctaPrimary: "Iniciar evaluación gratis",
    ctaSecondary: "Ver protocolos",
  },
  en: {
    eyebrow: "Verifiable scientific evidence",
    title1: "Sources & studies on",
    title2: "PubMed",
    sub: "Every pillar and recommendation on Hacked Aging links directly to peer-reviewed literature with verifiable PubMed and DOI links.",
    meta1: `${SCIENTIFIC_STUDIES.length} verified studies`,
    meta2: "Direct PubMed & DOI links",
    meta3: "Continuously reviewed",
    searchPlaceholder: "Search by topic, author, journal, or PMID...",
    searchAria: "Search scientific studies",
    clear: "Clear",
    allCategories: "All",
    savedOnly: "Saved",
    saveStudy: "Bookmark study",
    savedStudy: "Saved",
    empty: (q: string) =>
      q
        ? `No studies matched "${q}".`
        : "No saved studies yet. Tap the bookmark icon on any card.",
    findingsLabel: "Key findings",
    viewPubmed: "Open on PubMed",
    viewDoi: "DOI",
    ctaTitle: "Turn evidence into your daily routine",
    ctaSub: "Assess your current habits with no account required and focus on your highest-leverage pillar.",
    ctaPrimary: "Start free assessment",
    ctaSecondary: "View protocols",
  },
} as const;

const EMPTY_BOOKMARKS: string[] = [];
let bookmarksCacheRaw: string | null = null;
let bookmarksCacheValue: string[] = EMPTY_BOOKMARKS;
const bookmarkListeners = new Set<() => void>();

function subscribeBookmarks(callback: () => void) {
  bookmarkListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === BOOKMARKS_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    bookmarkListeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getBookmarksSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (raw === bookmarksCacheRaw) return bookmarksCacheValue;
    bookmarksCacheRaw = raw;
    if (!raw) {
      bookmarksCacheValue = EMPTY_BOOKMARKS;
    } else {
      const parsed = JSON.parse(raw);
      bookmarksCacheValue = Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === "string")
        : EMPTY_BOOKMARKS;
    }
    return bookmarksCacheValue;
  } catch {
    return EMPTY_BOOKMARKS;
  }
}

function getBookmarksServerSnapshot(): string[] {
  return EMPTY_BOOKMARKS;
}

function toggleBookmarkRecord(id: string) {
  const current = getBookmarksSnapshot();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(BOOKMARKS_KEY, raw);
    bookmarksCacheRaw = raw;
    bookmarksCacheValue = next;
  } catch {
    bookmarksCacheValue = next;
  }
  bookmarkListeners.forEach((cb) => cb());
}

export default function ResearchPage() {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const bookmarks = useSyncExternalStore(
    subscribeBookmarks,
    getBookmarksSnapshot,
    getBookmarksServerSnapshot
  );

  const toggleBookmark = (id: string) => toggleBookmarkRecord(id);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const paper of SCIENTIFIC_STUDIES) {
      map.set(paper.category.en, paper.category[lang]);
    }
    return Array.from(map.entries()).map(([key, label]) => ({ key, label }));
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCIENTIFIC_STUDIES.filter((paper) => {
      if (showSavedOnly && !bookmarks.includes(paper.id)) return false;
      if (selectedCategory !== "all" && paper.category.en !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        paper.title[lang].toLowerCase().includes(q) ||
        paper.category[lang].toLowerCase().includes(q) ||
        paper.journal.toLowerCase().includes(q) ||
        paper.authors.toLowerCase().includes(q) ||
        paper.pmid.includes(q)
      );
    });
  }, [query, selectedCategory, showSavedOnly, bookmarks, lang]);

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <section className="py-24 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-5 max-w-4xl mx-auto mt-4">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239]">
              {t.eyebrow}
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-[-0.03em]">
              {t.title1}{" "}
              <span className="headline-brand-gradient font-normal">{t.title2}</span>
            </h1>
            <p className="text-lg md:text-xl text-[#57534e] max-w-3xl mx-auto leading-relaxed">
              {t.sub}
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-[#57534e]">
              <span className="inline-flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#b42c3c]" />
                {t.meta1}
              </span>
              <span className="inline-flex items-center gap-2">
                <ExternalLink className="h-4 w-4 text-[#b42c3c]" />
                {t.meta2}
              </span>
              <span className="inline-flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#b42c3c]" />
                {t.meta3}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="max-w-2xl mx-auto">
            <div className="relative flex items-center gap-3 bg-white border border-stone-200 rounded-full px-5 py-2 shadow-sm">
              <Search className="h-4 w-4 text-[#57534e] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchAria}
                className="w-full py-2 text-sm bg-transparent text-[#1c1917] placeholder:text-[#78716c] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-medium text-[#9f1239] hover:underline whitespace-nowrap cursor-pointer"
                >
                  {t.clear}
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setShowSavedOnly(false);
              }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === "all" && !showSavedOnly
                  ? "bg-[#1c1917] text-white"
                  : "border border-stone-200 bg-white text-[#44403c] hover:border-[#b42c3c]"
              }`}
            >
              {t.allCategories} ({SCIENTIFIC_STUDIES.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.key);
                  setShowSavedOnly(false);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat.key && !showSavedOnly
                    ? "bg-[#1c1917] text-white"
                    : "border border-stone-200 bg-white text-[#44403c] hover:border-[#b42c3c]"
                }`}
              >
                {cat.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowSavedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                showSavedOnly
                  ? "bg-[#9f1239] text-white"
                  : "border border-rose-200 bg-rose-50/60 text-[#9f1239] hover:bg-rose-100"
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${showSavedOnly ? "fill-white" : ""}`} />
              {t.savedOnly} ({bookmarks.length})
            </button>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <p className="text-center text-[#57534e] py-12">{t.empty(query)}</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {filtered.map((paper) => {
                const isSaved = bookmarks.includes(paper.id);
                return (
                  <Card
                    key={paper.id}
                    className="border border-stone-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#9f1239] mb-1">
                        <span>
                          {paper.category[lang]} · {paper.year}
                        </span>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="text-[#57534e] tabular-nums">
                            PMID {paper.pmid}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleBookmark(paper.id)}
                            aria-label={isSaved ? t.savedStudy : t.saveStudy}
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                              isSaved
                                ? "bg-rose-100 text-[#9f1239]"
                                : "text-[#78716c] hover:bg-stone-100 hover:text-[#1c1917]"
                            }`}
                          >
                            <Bookmark
                              className={`h-3.5 w-3.5 ${isSaved ? "fill-[#9f1239]" : ""}`}
                            />
                            <span className="hidden sm:inline">
                              {isSaved ? t.savedStudy : t.saveStudy}
                            </span>
                          </button>
                        </div>
                      </div>
                      <CardTitle className="text-lg font-medium leading-snug text-[#1c1917]">
                        {paper.title[lang]}
                      </CardTitle>
                      <p className="text-xs text-[#57534e]">
                        {paper.authors} · {paper.journal} · {paper.cohort[lang]}
                      </p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-sm text-[#44403c] leading-relaxed">
                        {paper.summary[lang]}
                      </p>

                      <div className="bg-rose-50/50 border border-stone-200 rounded-xl p-4">
                        <h4 className="font-semibold text-xs text-[#1c1917] mb-2 flex items-center gap-1.5">
                          <CheckCircle className="h-3.5 w-3.5 text-[#b42c3c]" />
                          {t.findingsLabel}
                        </h4>
                        <ul className="space-y-1.5 text-sm text-[#44403c]">
                          {paper.keyFindings[lang].map((finding, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-[#b42c3c] mt-0.5">·</span>
                              <span>{finding}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between text-xs border-t border-stone-200 pt-3">
                        <span className="font-semibold text-[#1c1917] tabular-nums">
                          {paper.stat}{" "}
                          <span className="font-normal text-[#57534e]">
                            {paper.statLabel[lang]}
                          </span>
                        </span>
                        <div className="flex items-center gap-4 shrink-0">
                          {paper.doiUrl && (
                            <a
                              href={paper.doiUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#57534e] hover:text-[#9f1239] hover:underline"
                            >
                              {t.viewDoi}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          <a
                            href={paper.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#9f1239] hover:underline"
                          >
                            {t.viewPubmed}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white border-t border-stone-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-[#1c1917]">
              {t.ctaTitle}
            </h2>
            <p className="text-base text-[#57534e]">{t.ctaSub}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/assessment">
                <Button size="lg" className="rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white px-8 hover:opacity-95">
                  {t.ctaPrimary}
                </Button>
              </Link>
              <Link href="/protocols">
                <Button variant="outline" size="lg" className="rounded-full border-stone-300 text-[#1c1917] px-8 hover:border-[#b42c3c] hover:text-[#9f1239]">
                  {t.ctaSecondary}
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