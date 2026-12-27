import type { Language } from "@/components/i18n/LanguageProvider";

export interface ScientificStudy {
  id: string;
  pmid: string;
  doi?: string;
  url: string;
  doiUrl?: string;
  authors: string;
  journal: string;
  year: string;
  category: { es: string; en: string };
  title: { es: string; en: string };
  stat: string;
  statLabel: { es: string; en: string };
  summary: { es: string; en: string };
  keyFindings: { es: readonly string[]; en: readonly string[] };
  cohort: { es: string; en: string };
}

/**
 * Real, peer-reviewed studies indexed on PubMed backing the core pillars
 * and recovery modalities referenced by Hacked Aging.
 */
export const SCIENTIFIC_STUDIES: readonly ScientificStudy[] = [
  {
    id: "crf-mortality",
    pmid: "30646252",
    doi: "10.1001/jamanetworkopen.2018.3605",
    url: "https://pubmed.ncbi.nlm.nih.gov/30646252/",
    doiUrl: "https://doi.org/10.1001/jamanetworkopen.2018.3605",
    authors: "Mandsager K. et al.",
    journal: "JAMA Network Open",
    year: "2018",
    category: { es: "Cardio / VO₂max", en: "Cardio / VO₂max" },
    title: {
      es: "Capacidad cardiorrespiratoria y mortalidad a largo plazo",
      en: "Association of cardiorespiratory fitness with long-term mortality",
    },
    stat: "5.0×",
    statLabel: {
      es: "mayor riesgo (baja vs. élite)",
      en: "higher risk (low vs. elite)",
    },
    cohort: {
      es: "122,007 adultos · 8.4 años de seguimiento",
      en: "122,007 adults · 8.4-year median follow-up",
    },
    summary: {
      es: "Estudio retrospectivo en Cleveland Clinic que evaluó el rendimiento en prueba de esfuerzo y la mortalidad ajustada por edad, sexo y comorbilidades.",
      en: "Cleveland Clinic cohort study examining treadmill exercise capacity and risk-adjusted all-cause mortality.",
    },
    keyFindings: {
      es: [
        "El grupo de baja aptitud física tuvo un riesgo ajustado 5 veces mayor que el grupo élite (aHR 5.04; élite vs. bajo aHR 0.20).",
        "No se observó un efecto techo: pasar de aptitud alta a élite mantuvo beneficio adicional (aHR 0.77).",
        "Una baja capacidad aeróbica se asoció con mayor riesgo que factores clásicos como fumar, diabetes o hipertensión.",
      ],
      en: [
        "Lowest fitness performers had roughly a 5-fold higher risk-adjusted mortality vs. elite performers (elite vs. low aHR 0.20).",
        "No upper limit or plateau effect was observed; elite vs. high fitness still showed lower risk (aHR 0.77).",
        "Low cardiorespiratory fitness carried mortality risk exceeding smoking, diabetes, or hypertension.",
      ],
    },
  },
  {
    id: "strength-mortality",
    pmid: "35228201",
    doi: "10.1136/bjsports-2021-105061",
    url: "https://pubmed.ncbi.nlm.nih.gov/35228201/",
    doiUrl: "https://doi.org/10.1136/bjsports-2021-105061",
    authors: "Momma H. et al.",
    journal: "British Journal of Sports Medicine",
    year: "2022",
    category: { es: "Fuerza muscular", en: "Muscle strength" },
    title: {
      es: "Actividades de fortalecimiento muscular y menor riesgo de mortalidad",
      en: "Muscle-strengthening activities and risk of mortality in major diseases",
    },
    stat: "−10 a −17%",
    statLabel: {
      es: "menor riesgo de mortalidad",
      en: "lower mortality risk",
    },
    cohort: {
      es: "Revisión sistemática y meta-análisis de cohortes",
      en: "Systematic review & meta-analysis of cohort studies",
    },
    summary: {
      es: "Analizó estudios prospectivos evaluando el entrenamiento de resistencia independientemente de la actividad aeróbica.",
      en: "Pooled prospective studies assessing resistance training independently of aerobic exercise.",
    },
    keyFindings: {
      es: [
        "Asociado con 10% a 17% menor riesgo de mortalidad por todas las causas, ECV, cáncer total y diabetes.",
        "La máxima reducción de riesgo se observó con 30 a 60 minutos semanales de trabajo de fuerza.",
        "El beneficio se mantuvo de forma independiente al ejercicio aeróbico.",
      ],
      en: [
        "Associated with 10%–17% lower risk of all-cause mortality, CVD, total cancer, and diabetes.",
        "Peak risk reduction occurred around 30–60 minutes per week of strengthening activity.",
        "Protective association remained independent of aerobic physical activity.",
      ],
    },
  },
  {
    id: "sauna-cvd",
    pmid: "25705824",
    doi: "10.1001/jamainternmed.2014.8187",
    url: "https://pubmed.ncbi.nlm.nih.gov/25705824/",
    doiUrl: "https://doi.org/10.1001/jamainternmed.2014.8187",
    authors: "Laukkanen J.A. et al.",
    journal: "JAMA Internal Medicine",
    year: "2015",
    category: { es: "Terapia térmica", en: "Heat therapy" },
    title: {
      es: "Uso frecuente de sauna y mortalidad cardiovascular y general",
      en: "Sauna bathing and fatal cardiovascular and all-cause mortality",
    },
    stat: "−40%",
    statLabel: {
      es: "mortalidad general (4–7×/sem)",
      en: "all-cause mortality (4–7×/wk)",
    },
    cohort: {
      es: "2,315 hombres (42–60 años) · 20.7 años",
      en: "2,315 men (ages 42–60) · 20.7-year follow-up",
    },
    summary: {
      es: "Cohorte prospectiva en Finlandia (Estudio KIHD) sobre sauna tradicional finlandesa y eventos cardiovasculares fatales. La evidencia es observacional en sauna seca tradicional.",
      en: "Prospective Kuopio Ischemic Heart Disease cohort in Finland evaluating traditional dry sauna frequency and fatal cardiovascular events. Note: observational findings.",
    },
    keyFindings: {
      es: [
        "2–3 sesiones/semana vs. 1: −24% mortalidad general, −27% ECV fatal y −22% muerte súbita cardíaca.",
        "4–7 sesiones/semana vs. 1: −40% mortalidad general, −50% ECV fatal y −63% muerte súbita cardíaca.",
        "Relación dosis-respuesta en una cohorte observacional de sauna tradicional finlandesa.",
      ],
      en: [
        "2–3 sessions/week vs. 1: −24% all-cause mortality, −27% fatal CVD, −22% sudden cardiac death.",
        "4–7 sessions/week vs. 1: −40% all-cause mortality, −50% fatal CVD, −63% sudden cardiac death.",
        "Dose-response pattern observed in a traditional Finnish dry-sauna cohort (not causal proof).",
      ],
    },
  },
  {
    id: "central-fat-mortality",
    pmid: "32967840",
    doi: "10.1136/bmj.m3324",
    url: "https://pubmed.ncbi.nlm.nih.gov/32967840/",
    doiUrl: "https://doi.org/10.1136/bmj.m3324",
    authors: "Jayedi A. et al.",
    journal: "BMJ",
    year: "2020",
    category: { es: "Metabolismo", en: "Metabolism" },
    title: {
      es: "Adiposidad central, circunferencia de cintura y mortalidad",
      en: "Central fatness and risk of all-cause mortality",
    },
    stat: "72",
    statLabel: {
      es: "estudios prospectivos analizados",
      en: "prospective cohorts analyzed",
    },
    cohort: {
      es: "Meta-análisis dosis-respuesta · BMJ 2020",
      en: "Dose-response meta-analysis · BMJ 2020",
    },
    summary: {
      es: "Evaluó la relación entre medidas de grasa visceral/central (circunferencia de cintura, relación cintura-cadera) y mortalidad por todas las causas.",
      en: "Evaluated how central adiposity measures (waist circumference, waist-to-hip ratio) track with all-cause mortality risk.",
    },
    keyFindings: {
      es: [
        "La circunferencia de cintura y la relación cintura-cadera se asocian con mayor riesgo de mortalidad incluso tras ajustar por IMC.",
        "La distribución central de grasa aporta información clínica que el peso total no refleja.",
        "Útil como métrica simple de seguimiento junto con marcadores metabólicos de laboratorio.",
      ],
      en: [
        "Waist circumference and waist-to-hip ratio associate with higher mortality risk even after adjusting for BMI.",
        "Central fat distribution captures risk that body weight alone misses.",
        "Practical tracking metric alongside standard blood metabolic markers.",
      ],
    },
  },
  {
    id: "sleep-mortality",
    pmid: "20469800",
    url: "https://pubmed.ncbi.nlm.nih.gov/20469800/",
    authors: "Cappuccio F.P. et al.",
    journal: "Sleep",
    year: "2010",
    category: { es: "Sueño", en: "Sleep" },
    title: {
      es: "Duración del sueño y mortalidad por todas las causas",
      en: "Sleep duration and all-cause mortality: systematic review & meta-analysis",
    },
    stat: "1.3M+",
    statLabel: {
      es: "participantes analizados",
      en: "participants pooled",
    },
    cohort: {
      es: "Meta-análisis de estudios prospectivos",
      en: "Meta-analysis of prospective cohorts",
    },
    summary: {
      es: "Consolida cohortes prospectivas de más de 1.3 millones de adultos mostrando una relación en forma de U entre horas de sueño y mortalidad.",
      en: "Pools prospective cohorts covering over 1.3 million adults, revealing a U-shaped link between sleep duration and mortality.",
    },
    keyFindings: {
      es: [
        "Dormir menos de 6 horas se asoció con mayor riesgo relativo de mortalidad (RR 1.12).",
        "Dormir más de 9 horas también mostró mayor asociación de riesgo (RR 1.30), reflejando a menudo condiciones subyacentes.",
        "Refuerza la importancia de proteger una ventana regular de 7–8 horas de sueño reparador.",
      ],
      en: [
        "Short sleep (<6 h) associated with higher relative mortality risk (RR 1.12).",
        "Long sleep (>9 h) also showed higher risk (RR 1.30), often linked to underlying health factors.",
        "Supports protecting a consistent 7–8 hour window of restorative sleep.",
      ],
    },
  },
  {
    id: "hrv-mortality",
    pmid: "36243195",
    doi: "10.1016/j.neubiorev.2022.104907",
    url: "https://pubmed.ncbi.nlm.nih.gov/36243195/",
    doiUrl: "https://doi.org/10.1016/j.neubiorev.2022.104907",
    authors: "Jarczok M.N. et al.",
    journal: "Neuroscience & Biobehavioral Reviews",
    year: "2022",
    category: { es: "HRV / Recuperación", en: "HRV / Recovery" },
    title: {
      es: "Variabilidad de frecuencia cardíaca (HRV) en la predicción de mortalidad",
      en: "Heart rate variability in the prediction of mortality",
    },
    stat: "HRV",
    statLabel: {
      es: "predictor autonómico validado",
      en: "validated autonomic marker",
    },
    cohort: {
      es: "Revisión sistemática en población sana y clínica",
      en: "Systematic review of healthy & clinical cohorts",
    },
    summary: {
      es: "Revisión sistemática y meta-análisis que evalúa los parámetros de HRV como indicadores de mortalidad en distintas poblaciones.",
      en: "Systematic review and meta-analysis evaluating HRV parameters as mortality predictors across populations.",
    },
    keyFindings: {
      es: [
        "Valores más bajos de variabilidad cardíaca se asocian consistentemente con mayor riesgo de mortalidad.",
        "Permite monitorear de forma no invasiva el balance del sistema nervioso autónomo.",
        "Debe interpretarse por tendencias personales (baseline) y no por una sola noche aislada.",
      ],
      en: [
        "Lower HRV values consistently associate with increased mortality risk across cohorts.",
        "Offers a non-invasive readout of autonomic nervous system balance.",
        "Best interpreted via longitudinal personal baselines rather than single-night snapshots.",
      ],
    },
  },
  {
    id: "pbm-mitochondria",
    pmid: "29164625",
    url: "https://pubmed.ncbi.nlm.nih.gov/29164625/",
    authors: "Hamblin M.R.",
    journal: "Photochemistry and Photobiology",
    year: "2018",
    category: { es: "Fotobiomodulación", en: "Photobiomodulation" },
    title: {
      es: "Mecanismos mitocondriales y señalización redox en fotobiomodulación",
      en: "Mechanisms and mitochondrial redox signaling in photobiomodulation",
    },
    stat: "ATP",
    statLabel: {
      es: "vía citocromo c oxidasa",
      en: "cytochrome c oxidase pathway",
    },
    cohort: {
      es: "Revisión científica mecanística · 2018",
      en: "Mechanistic scientific review · 2018",
    },
    summary: {
      es: "Explica cómo la luz roja e infrarroja cercana interactúa con las mitocondrias, principalmente en el Complejo IV (citocromo c oxidasa). Mecanismo biológico sólido; los efectos clínicos varían según dosis y longitud de onda.",
      en: "Details how red and near-infrared light interacts with mitochondrial Complex IV (cytochrome c oxidase). Strong cellular mechanism; clinical outcomes depend on dose and wavelength.",
    },
    keyFindings: {
      es: [
        "La absorción de fotones favorece la disociación de óxido nítrico inhibitorio en el Complejo IV.",
        "Puede mejorar el potencial de membrana mitocondrial y la producción celular de ATP.",
        "Los protocolos domésticos requieren potencia y longitud de onda adecuadas para replicar los rangos estudiados.",
      ],
      en: [
        "Photon absorption helps dissociate inhibitory nitric oxide from Complex IV.",
        "Supports mitochondrial membrane potential and cellular ATP synthesis.",
        "At-home devices must deliver appropriate irradiance and wavelengths to match studied ranges.",
      ],
    },
  },
  {
    id: "pemf-oa",
    pmid: "38610722",
    url: "https://pubmed.ncbi.nlm.nih.gov/38610722/",
    authors: "Cianni L. et al.",
    journal: "Journal of Clinical Medicine",
    year: "2024",
    category: { es: "Evidencia emergente", en: "Emerging evidence" },
    title: {
      es: "Campos electromagnéticos pulsados (PEMF) en osteoartritis",
      en: "Current evidence using pulsed electromagnetic fields in osteoarthritis",
    },
    stat: "2024",
    statLabel: {
      es: "revisión sistemática (heterogénea)",
      en: "systematic review (mixed dosing)",
    },
    cohort: {
      es: "Revisión sistemática · J Clin Med 2024",
      en: "Systematic review · J Clin Med 2024",
    },
    summary: {
      es: "Revisa estudios clínicos en osteoartritis: reporta mejoras en dolor (VAS) y función (WOMAC) en varios ensayos, pero advierte alta variabilidad de parámetros entre equipos comerciales.",
      en: "Reviews osteoarthritis trials reporting VAS pain and WOMAC improvements in several studies, while flagging major variability in commercial device parameters.",
    },
    keyFindings: {
      es: [
        "Se observan reducciones de dolor y rigidez en estudios a corto plazo para osteoartritis.",
        "No existe aún consenso universal de frecuencia, forma de onda e intensidad entre dispositivos.",
        "Por transparencia, clasificamos PEMF como evidencia emergente y complementaria, no como primera línea.",
      ],
      en: [
        "Short-term trials report pain and stiffness improvements in osteoarthritis cohorts.",
        "No universal standard exists yet for frequency, waveform, or intensity across devices.",
        "For transparency, we classify PEMF as emerging adjunctive evidence rather than first-line care.",
      ],
    },
  },
] as const;

export function getFeaturedStudies(lang: Language) {
  return SCIENTIFIC_STUDIES.slice(0, 3).map((s) => ({
    id: s.id,
    pmid: s.pmid,
    url: s.url,
    journal: s.journal,
    year: s.year,
    authors: s.authors,
    category: s.category[lang],
    title: s.title[lang],
    stat: s.stat,
    statLabel: s.statLabel[lang],
    cohort: s.cohort[lang],
    summary: s.summary[lang],
  }));
}
