"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import {
  Play,
  Pause,
  Search,
  CheckCircle2,
  UserCheck,
  DollarSign,
  Layers,
  ShieldAlert,
  FileJson,
  FileSpreadsheet,
  Video,
  Info,
  MessageSquare,
  ExternalLink,
  Briefcase,
  Cpu,
} from "lucide-react";

/**
 * URL del video demo (YouTube embed o ruta local /videos/...).
 * Dejar vacío hasta grabar el video; al rellenarlo se renderizará el reproductor automáticamente.
 */
const DEMO_VIDEO_URL = "https://www.youtube.com/embed/X6Z42HIilrM?rel=0";

interface SampleJob {
  id: string;
  recruiter: string;
  recruiterRole: string;
  badge: "RECRUITER" | "HIRING TEAM";
  title: string;
  company: string;
  salary?: string;
  location: string;
}

const SAMPLE_JOBS: SampleJob[] = [
  {
    id: "4128901234",
    recruiter: "Courtney Ball",
    recruiterRole: "Senior Technical Recruiter",
    badge: "RECRUITER",
    title: "Junior Data Analyst",
    company: "Currie & Brown",
    salary: "$65,000 – $78,000/yr",
    location: "Remote · Full-time",
  },
  {
    id: "4128905678",
    recruiter: "Sukhdev R.",
    recruiterRole: "Technical Sourcer",
    badge: "RECRUITER",
    title: "Data Engineer",
    company: "BeaconFire Inc.",
    salary: "$62,000 – $80,000/yr",
    location: "Hybrid · Full-time",
  },
  {
    id: "4128909912",
    recruiter: "Shane Paynter",
    recruiterRole: "Managing Partner · Talent",
    badge: "HIRING TEAM",
    title: "Junior AI Engineer",
    company: "Emonics LLC",
    location: "On-site · Full-time",
  },
];

export function LinkedInRecruiterShowcase() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [activeChallenge, setActiveChallenge] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [autoPilotActive, setAutoPilotActive] = useState(false);
  const [selectedJob, setSelectedJob] = useState<SampleJob | null>(null);

  const filteredJobs = SAMPLE_JOBS.filter((job) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      job.recruiter.toLowerCase().includes(q) ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      (job.salary && job.salary.toLowerCase().includes(q))
    );
  });

  const challenges = isEn
    ? [
        {
          id: 1,
          title: "01. Virtualized DOM List Traversal",
          summary:
            "LinkedIn's job search uses virtualized scrolling that keeps only 2–4 job cards mounted in the DOM at any moment.",
          details:
            "The Auto-Pilot engine combines physical container scrolling, synthetic wheel/scroll events, and a MutationObserver to incrementally discover, click, and process every card without skipping off-screen items.",
          highlights: [
            "Automatic scroll container detection across LinkedIn layout variants",
            "Configurable pacing delay & max-jobs cap to keep interaction natural",
            "Real-time progress sync with the Chrome Side Panel",
          ],
        },
        {
          id: 2,
          title: "02. URN Job ID Deduplication & SPA Guard",
          summary:
            "Matching by job title caused false skips when different postings shared identical titles (e.g. 'Data Analyst').",
          details:
            "Replaced title-based matching with strict URN/Job ID extraction from card attributes and URLs, paired with a capture-phase navigation guard that prevents clicking <a> tags from triggering full-page redirects.",
          highlights: [
            "Zero false skips across homonymous job postings",
            "Capture-phase click interception keeps the split-pane intact",
            "Resilient card selector resolution (div[role='button'] & li parents)",
          ],
        },
        {
          id: 3,
          title: "03. Dual Salary Extraction & Unicode NFKD",
          summary:
            "Salary ranges appear inconsistently in either the list card or the job description, often using mathematical bold Unicode.",
          details:
            "A dedicated salary-extractor module normalizes text via Unicode NFKD before applying multi-currency RegEx patterns across both the card summary and full job description.",
          highlights: [
            "NFKD normalization converts styled Unicode digits to plain ASCII",
            "Extracts hourly, monthly, and annual compensation ranges",
            "Falls back from card metadata to full job description text",
          ],
        },
        {
          id: 4,
          title: "04. Multi-Layer Pagination & Data Portability",
          summary:
            "LinkedIn frequently obfuscates CSS classes, breaking brittle class-based next-page selectors.",
          details:
            "Pagination detection layers data-testid attributes, SVG chevron icon IDs, and localized button labels. Collected leads can be exported to CSV or backed up/restored via deduplicated JSON.",
          highlights: [
            "Detects pagination via data-testid, #chevron-right-outline-small & text",
            "JSON backup & import with automatic Job ID deduplication",
            "One-click CSV export for spreadsheets and CRM tracking",
          ],
        },
      ]
    : [
        {
          id: 1,
          title: "01. Recorrido de Listas Virtualizadas en DOM",
          summary:
            "El buscador de LinkedIn usa scroll virtualizado y solo mantiene entre 2 y 4 tarjetas montadas en el DOM a la vez.",
          details:
            "El motor de Auto-Pilot combina scroll físico sobre el contenedor, eventos sintéticos wheel/scroll y un MutationObserver para descubrir, abrir y procesar cada oferta sin perder elementos fuera de pantalla.",
          highlights: [
            "Detección automática del contenedor de scroll ante cambios de layout",
            "Retardo configurable y límite máximo de ofertas por sesión",
            "Sincronización de progreso en tiempo real con el Side Panel",
          ],
        },
        {
          id: 2,
          title: "02. Deduplicación por URN/Job ID y Guarda SPA",
          summary:
            "Deduplicar por título provocaba saltos erróneos cuando distintas empresas publicaban vacantes con el mismo nombre.",
          details:
            "Se implementó extracción estricta de Job ID (URN) desde atributos y URLs, junto con un listener en fase de captura que evita que los enlaces <a> disparen redirecciones de página completa.",
          highlights: [
            "Cero omisiones en vacantes homónimas (ej. múltiples 'Data Analyst')",
            "Interceptación de clics en fase de captura para mantener el panel dividido",
            "Resolución robusta de tarjetas (div[role='button'] y nodos padre li)",
          ],
        },
        {
          id: 3,
          title: "03. Extracción Dual de Salarios y Unicode NFKD",
          summary:
            "Los salarios aparecen de forma irregular en la tarjeta o en la descripción, a menudo con caracteres Unicode matemáticos.",
          details:
            "El módulo salary-extractor normaliza el texto con Unicode NFKD antes de aplicar expresiones regulares multidivisa tanto en el resumen de la tarjeta como en la descripción completa.",
          highlights: [
            "Normalización NFKD para convertir dígitos Unicode estilizados a ASCII",
            "Soporte para rangos salariales por hora, mes o año",
            "Estrategia dual: prioridad a tarjeta con respaldo en descripción",
          ],
        },
        {
          id: 4,
          title: "04. Paginación Multicapa y Portabilidad JSON/CSV",
          summary:
            "LinkedIn ofusca dinámicamente sus clases CSS, rompiendo selectores tradicionales basados en nombres de clase.",
          details:
            "La paginación combina detección por data-testid, ID del icono SVG chevron y texto localizado. Además, los datos guardados se exportan a CSV o se respaldan/importan en JSON sin duplicados.",
          highlights: [
            "Detección por data-testid, #chevron-right-outline-small y etiqueta",
            "Importación y backup en JSON con deduplicación automática por Job ID",
            "Exportación directa a CSV lista para Excel o seguimiento CRM",
          ],
        },
      ];

  const currentChallenge = challenges.find((c) => c.id === activeChallenge) ?? challenges[0];

  return (
    <div className="space-y-12">
      {/* 1. Video Demo Section */}
      <div>
        <h2 className="text-3xl font-bold mb-6">
          {isEn ? "Video Demo" : "Demostración en Video"}
        </h2>
        <Card className="overflow-hidden border-border/60">
          <CardContent className="p-6">
            {DEMO_VIDEO_URL ? (
              <div className="relative w-full overflow-hidden rounded-xl shadow-xl bg-black">
                <div className="relative" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src={DEMO_VIDEO_URL}
                    title="LinkedIn Recruiter Finder Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border bg-muted/40 p-8 md:p-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                  <Video className="w-7 h-7" />
                </div>
                <div className="space-y-2 max-w-lg mx-auto">
                  <Badge variant="secondary" className="text-xs">
                    {isEn ? "Recording Coming Soon" : "Grabación en preparación"}
                  </Badge>
                  <h3 className="text-xl font-semibold">
                    {isEn
                      ? "Auto-Pilot & Side Panel Walkthrough"
                      : "Recorrido del Auto-Pilot y Side Panel"}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {isEn
                      ? "A full video walkthrough showing the extension scanning virtualized LinkedIn pages, extracting recruiters & salaries, and exporting to JSON/CSV will be embedded here shortly."
                      : "Próximamente se añadirá aquí el video demostrativo con la extensión recorriendo páginas de LinkedIn en vivo, detectando recruiters, extrayendo salarios y exportando a JSON/CSV."}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 2. Interactive Side Panel Preview */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h2 className="text-3xl font-bold">
              {isEn ? "Interactive Side Panel Preview" : "Vista Previa Interactiva del Side Panel"}
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              {isEn
                ? "Try the dark-mode Chrome Side Panel UI: filter sample leads, toggle Auto-Pilot, or inspect job details."
                : "Prueba la interfaz del Side Panel en modo oscuro: filtra ofertas de ejemplo, activa el Auto-Pilot simulado o abre el detalle."}
            </p>
          </div>
          <Badge variant="outline" className="w-fit text-xs">
            Manifest V3 · Vanilla JS
          </Badge>
        </div>

        <Card className="bg-slate-950 text-slate-100 border-slate-800 shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-12">
            {/* Left: Side Panel Mock */}
            <div className="lg:col-span-7 p-5 md:p-6 border-b lg:border-b-0 lg:border-r border-slate-800 space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/linkedin-recruiter-finder/icon-128.png"
                    alt="LinkedIn Recruiter Finder icon"
                    className="w-9 h-9 rounded-lg border border-slate-700"
                  />
                  <div>
                    <div className="font-bold text-sm text-white">Recruiter Finder</div>
                    <div className="text-[11px] uppercase tracking-wider text-sky-400 font-medium">
                      LinkedIn Jobs · MV3
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
                    disabled
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                    CSV
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800"
                    disabled
                  >
                    <FileJson className="w-3.5 h-3.5 mr-1 text-sky-400" />
                    JSON
                  </Button>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-2.5 text-center">
                  <div className="text-lg font-bold text-sky-400">34</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    {isEn ? "Saved Jobs" : "Ofertas"}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-2.5 text-center">
                  <div className="text-lg font-bold text-emerald-400">27</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    {isEn ? "Companies" : "Empresas"}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-2.5 text-center">
                  <div className="text-lg font-bold text-amber-400">6</div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    {isEn ? "Today" : "Hoy"}
                  </div>
                </div>
              </div>

              {/* Search + Auto-Pilot Bar */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isEn ? "Search company, recruiter, salary..." : "Buscar empresa, recruiter, salario..."
                    }
                    className="w-full h-9 pl-8 pr-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <Button
                  size="sm"
                  onClick={() => setAutoPilotActive((v) => !v)}
                  className={
                    autoPilotActive
                      ? "bg-amber-600 hover:bg-amber-700 text-white h-9 text-xs"
                      : "bg-sky-600 hover:bg-sky-700 text-white h-9 text-xs"
                  }
                >
                  {autoPilotActive ? (
                    <>
                      <Pause className="w-3.5 h-3.5 mr-1.5" />
                      {isEn ? "Pause Auto-Pilot" : "Pausar Auto-Pilot"}
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 mr-1.5" />
                      Auto-Pilot
                    </>
                  )}
                </Button>
              </div>

              {autoPilotActive && (
                <div className="rounded-lg bg-sky-500/10 border border-sky-500/30 px-3 py-2 text-xs text-sky-300 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
                    {isEn
                      ? "Scanning virtualized list · Page 2 (25/50)"
                      : "Escaneando lista virtualizada · Página 2 (25/50)"}
                  </span>
                  <span className="font-mono text-[11px]">2.0s delay</span>
                </div>
              )}

              {/* Sample Cards */}
              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className={`rounded-xl border p-3.5 transition-colors cursor-pointer ${
                      selectedJob?.id === job.id
                        ? "bg-slate-900 border-sky-500/60"
                        : "bg-slate-900/70 border-slate-800 hover:border-slate-700"
                    }`}
                    onClick={() => setSelectedJob(job)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-xs font-bold text-sky-300">
                          {job.recruiter
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white">{job.recruiter}</div>
                          <div className="text-[11px] text-slate-400">{job.recruiterRole}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30">
                        {job.badge}
                      </span>
                    </div>

                    <div className="text-sm font-semibold text-slate-100">{job.title}</div>
                    <div className="text-xs text-slate-400 mb-2">{job.company}</div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {job.salary ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          <DollarSign className="w-3 h-3" />
                          {job.salary}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-500">{job.location}</span>
                      )}

                      <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                        <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 inline-flex items-center gap-1">
                          <Info className="w-3 h-3 text-sky-400" />
                          Info
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 inline-flex items-center gap-1">
                          <MessageSquare className="w-3 h-3 text-emerald-400" />
                          {isEn ? "Message" : "Mensaje"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                {filteredJobs.length === 0 && (
                  <div className="text-center py-6 text-xs text-slate-500">
                    {isEn ? "No matching sample leads." : "Sin resultados para ese filtro."}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Selected Card / Modular Architecture Summary */}
            <div className="lg:col-span-5 p-5 md:p-6 bg-slate-900/50 flex flex-col justify-between space-y-5">
              {selectedJob ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-sky-500/20 text-sky-300 border-sky-500/30 hover:bg-sky-500/20">
                      {isEn ? "Job Detail Modal" : "Modal de Detalle"}
                    </Badge>
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      {isEn ? "Close" : "Cerrar"}
                    </button>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{selectedJob.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {selectedJob.company} · {selectedJob.location}
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-3 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Job ID (URN):</span>
                      <span className="font-mono text-sky-300">{selectedJob.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Recruiter:</span>
                      <span className="text-slate-200">{selectedJob.recruiter}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">{isEn ? "Salary:" : "Salario:"}</span>
                      <span className="text-emerald-300">
                        {selectedJob.salary ?? (isEn ? "Not disclosed" : "No especificado")}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isEn
                      ? "In the real extension, this modal displays the full extracted job description with one-click copy, direct recruiter messaging links, and the original LinkedIn URL."
                      : "En la extensión real, este modal muestra la descripción completa extraída con copia en un clic, enlace directo al perfil/mensaje del recruiter y URL original de LinkedIn."}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold uppercase tracking-wider">
                    <Cpu className="w-4 h-4" />
                    {isEn ? "Modular MV3 Structure" : "Estructura Modular MV3"}
                  </div>
                  <pre className="text-[11px] leading-relaxed font-mono text-slate-300 bg-slate-950/90 border border-slate-800 rounded-lg p-3.5 overflow-x-auto">
{`linkedin-recruiter-finder/
├── manifest.json          # MV3 + sidePanel
├── background.js          # Storage relay & JSON import
├── content.js             # Orchestrator + Observer
├── content/
│   ├── salary-extractor.js # Dual salary + NFKD
│   ├── job-parser.js       # Recruiter & metadata
│   └── autopilot.js        # Virtual scroll & pages
└── sidepanel/
    └── sidepanel.{html,css,js}`}
                  </pre>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isEn
                      ? "Click any card on the left to preview the extracted detail modal."
                      : "Haz clic en cualquier tarjeta de la izquierda para previsualizar el modal de detalle."}
                  </p>
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span>{isEn ? "Zero external dependencies" : "0 dependencias externas"}</span>
                <a
                  href="https://github.com/KimetzL/linkedin-recruiter-finder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-400 hover:underline"
                >
                  GitHub Repo
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* 3. Engineering Challenges Deep-Dive */}
      <div>
        <h2 className="text-3xl font-bold mb-6">
          {isEn ? "Engineering Challenges & Architecture" : "Retos de Ingeniería y Arquitectura"}
        </h2>

        <div className="grid md:grid-cols-4 gap-3 mb-6">
          {challenges.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setActiveChallenge(ch.id)}
              className={`text-left p-3.5 rounded-xl border transition-all ${
                activeChallenge === ch.id
                  ? "bg-primary/10 border-primary shadow-sm"
                  : "bg-card border-border/60 hover:border-primary/40"
              }`}
            >
              <div className="text-xs font-mono text-primary font-semibold mb-1">
                0{ch.id}
              </div>
              <div className="text-sm font-semibold leading-snug">
                {ch.title.replace(/^0\d\.\s*/, "")}
              </div>
            </button>
          ))}
        </div>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              {activeChallenge === 1 && <Layers className="w-5 h-5 text-primary" />}
              {activeChallenge === 2 && <ShieldAlert className="w-5 h-5 text-primary" />}
              {activeChallenge === 3 && <DollarSign className="w-5 h-5 text-primary" />}
              {activeChallenge === 4 && <Briefcase className="w-5 h-5 text-primary" />}
              {currentChallenge.title}
            </CardTitle>
            <CardDescription className="text-sm">{currentChallenge.summary}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {currentChallenge.details}
            </p>
            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              {currentChallenge.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 border border-border/50 text-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
