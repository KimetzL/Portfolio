"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ExternalLink,
  Database,
  Shield,
  Globe,
  Zap,
  CheckCircle2,
  Search,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function JobEngineShowcaseSection() {
  const { locale } = useLanguage();
  const [activeStep, setActiveStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [portalFilter, setPortalFilter] = useState("all");
  const [comunaFilter, setComunaFilter] = useState("all");
  const [modalidadFilter, setModalidadFilter] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const pizarraScrollRef = useRef<HTMLDivElement>(null);

  const sampleOffersEs = [
    { id: "EP-98231", titulo: "Técnico en Enfermería / Turno Diurno", portal: "Empleos Públicos", empresa: "Hospital Regional de Talca", comuna: "Talca", comunaKey: "talca", modalidad: "Presencial", modalidadKey: "presencial", jornada: "Jornada Completa", sueldo: "$780.000 Líquido", carrera: "Técnico en Enfermería", fecha: "2026-07-27" },
    { id: "BNE-44120", titulo: "Asistente de Campo Agrícola", portal: "BNE", empresa: "Agroindustrial El Aconcagua S.A.", comuna: "Curicó", comunaKey: "curico", modalidad: "Presencial", modalidadKey: "presencial", jornada: "Jornada Completa", sueldo: "$750.000", carrera: "Técnico Agrícola", fecha: "2026-07-26" },
    { id: "GOB-1092", titulo: "Asistente Administrativo & Soporte Digital", portal: "Get on Board", empresa: "Servicios Corporativos Maule", comuna: "Remoto", comunaKey: "remoto", modalidad: "Remoto", modalidadKey: "remoto", jornada: "Jornada Completa", sueldo: "$850.000", carrera: "Administración de Empresas", fecha: "2026-07-28" },
    { id: "LAB-77612", titulo: "Operario de Bodega y Control de Inventario", portal: "Laborum", empresa: "ECRGROUP", comuna: "Linares", comunaKey: "linares", modalidad: "Presencial", modalidadKey: "presencial", jornada: "Por Turnos", sueldo: "$650.000 Líquido", carrera: "Técnico en Logística", fecha: "2026-07-25" },
    { id: "TRAB-5531", titulo: "Asistente Contable y Remuneraciones", portal: "Trabajando.cl", empresa: "Agrícola Maule Sur Ltda.", comuna: "San Javier", comunaKey: "sanjavier", modalidad: "Híbrido", modalidadKey: "hibrido", jornada: "Jornada Completa", sueldo: "$820.000", carrera: "Contabilidad General", fecha: "2026-07-26" },
    { id: "CT-88912", titulo: "Técnico Mecánico Automotriz / Mantención", portal: "ChileTrabajos", empresa: "CMPC Celulosa", comuna: "Constitución", comunaKey: "constitucion", modalidad: "Presencial", modalidadKey: "presencial", jornada: "Jornada Completa", sueldo: "$850.000 Líquido", carrera: "Mecánica Automotriz", fecha: "2026-07-27" },
    { id: "TEE-3011", titulo: "Administrativo de Finanzas y Presupuesto", portal: "Trabaja en el Estado", empresa: "Servicio de Salud Maule", comuna: "Talca", comunaKey: "talca", modalidad: "Presencial", modalidadKey: "presencial", jornada: "Jornada Completa", sueldo: "$950.000", carrera: "Administración de Empresas", fecha: "2026-07-24" },
    { id: "BNE-88219", titulo: "Dibujante Técnico AutoCAD / Obras Civiles", portal: "BNE", empresa: "Constructora del Centro", comuna: "Cauquenes", comunaKey: "cauquenes", modalidad: "Presencial", modalidadKey: "presencial", jornada: "Jornada Completa", sueldo: "$920.000", carrera: "Técnico en Obras Civiles", fecha: "2026-07-27" },
  ];

  const sampleOffersEn = [
    { id: "EP-98231", titulo: "Nursing Technician / Day Shift", portal: "Empleos Públicos", empresa: "Hospital Regional de Talca", comuna: "Talca", comunaKey: "talca", modalidad: "On-site", modalidadKey: "presencial", jornada: "Full-Time", sueldo: "$780,000 Net CLP", carrera: "Nursing Technician", fecha: "2026-07-27" },
    { id: "BNE-44120", titulo: "Agricultural Field Assistant", portal: "BNE", empresa: "Agroindustrial El Aconcagua S.A.", comuna: "Curicó", comunaKey: "curico", modalidad: "On-site", modalidadKey: "presencial", jornada: "Full-Time", sueldo: "$750,000 CLP", carrera: "Agricultural Technician", fecha: "2026-07-26" },
    { id: "GOB-1092", titulo: "Administrative & Digital Support Assistant", portal: "Get on Board", empresa: "Servicios Corporativos Maule", comuna: "Remote", comunaKey: "remoto", modalidad: "Remote", modalidadKey: "remoto", jornada: "Full-Time", sueldo: "$850,000 CLP", carrera: "Business Administration", fecha: "2026-07-28" },
    { id: "LAB-77612", titulo: "Warehouse & Inventory Control Operator", portal: "Laborum", empresa: "ECRGROUP", comuna: "Linares", comunaKey: "linares", modalidad: "On-site", modalidadKey: "presencial", jornada: "Shift-Based", sueldo: "$650,000 Net CLP", carrera: "Logistics Technician", fecha: "2026-07-25" },
    { id: "TRAB-5531", titulo: "Accounting & Payroll Assistant", portal: "Trabajando.cl", empresa: "Agrícola Maule Sur Ltda.", comuna: "San Javier", comunaKey: "sanjavier", modalidad: "Hybrid", modalidadKey: "hibrido", jornada: "Full-Time", sueldo: "$820,000 CLP", carrera: "General Accounting", fecha: "2026-07-26" },
    { id: "CT-88912", titulo: "Automotive & Maintenance Mechanical Tech", portal: "ChileTrabajos", empresa: "CMPC Celulosa", comuna: "Constitución", comunaKey: "constitucion", modalidad: "On-site", modalidadKey: "presencial", jornada: "Full-Time", sueldo: "$850,000 Net CLP", carrera: "Automotive Mechanics", fecha: "2026-07-27" },
    { id: "TEE-3011", titulo: "Finance & Budget Administrative Officer", portal: "Trabaja en el Estado", empresa: "Servicio de Salud Maule", comuna: "Talca", comunaKey: "talca", modalidad: "On-site", modalidadKey: "presencial", jornada: "Full-Time", sueldo: "$950,000 CLP", carrera: "Business Administration", fecha: "2026-07-24" },
    { id: "BNE-88219", titulo: "AutoCAD Technical Drafter / Civil Works", portal: "BNE", empresa: "Constructora del Centro", comuna: "Cauquenes", comunaKey: "cauquenes", modalidad: "On-site", modalidadKey: "presencial", jornada: "Full-Time", sueldo: "$920,000 CLP", carrera: "Civil Works Technician", fecha: "2026-07-27" },
  ];

  const sampleOffers = locale === "en" ? sampleOffersEn : sampleOffersEs;

  const filteredOffers = sampleOffers.filter((o) => {
    const matchesSearch = !searchQuery || 
      o.titulo.toLowerCase().includes(searchQuery.toLowerCase()) || 
      o.empresa.toLowerCase().includes(searchQuery.toLowerCase()) || 
      o.comuna.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.portal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.carrera.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPortal = portalFilter === "all" || o.portal === portalFilter;
    const matchesComuna = comunaFilter === "all" || o.comunaKey === comunaFilter || o.comuna === comunaFilter;
    const matchesModalidad = modalidadFilter === "all" || o.modalidadKey === modalidadFilter || o.modalidad === modalidadFilter;
    return matchesSearch && matchesPortal && matchesComuna && matchesModalidad;
  });

  const pipelineStepsEs: { [key: number]: { title: string; desc: string; highlights: string[] } } = {
    1: {
      title: "01. Extracción Multi-Fuente (APIs, HTTP & Playwright)",
      desc: "Arquitectura desacoplada que utiliza la técnica óptima según la fuente: REST APIs para BNE y Get on Board, HTTP/lxml de alto rendimiento para Empleos Públicos y ChileTrabajos, y automatización con Playwright para portales con renderizado JS (Trabajando, Laborum).",
      highlights: [
        "User-Agent transparente institucional: IES-CareerBot/1.0",
        "Delays aleatorios éticos de 1s a 3s entre peticiones",
        "Caché local HTTP (cache_http.py) con TTL configurable (4h / 24h)"
      ]
    },
    2: {
      title: "02. Persistencia Incremental & Parada Temprana",
      desc: "Cada oferta extraída se serializa e inserta de forma inmediata al final del CSV individual en disco (mode='a'). Además, si el 100% de las ofertas de una página completa ya existen en la base de datos local, la paginación se aborta inmediatamente.",
      highlights: [
        "Cero pérdida de datos ante interrupciones de red o suspensión del SO",
        "Tiempo de escritura constante sin reescritura de archivos",
        "Reducción del tiempo incremental de 3 horas a solo 2-4 minutos"
      ]
    },
    3: {
      title: "03. Transformación & Motor RegEx NLP (extractor_helpers.py)",
      desc: "Librería centralizada de expresiones regulares que procesa títulos y descripciones no estructurados para extraer sueldos explícitos, clasificar la modalidad de trabajo (Remoto, Híbrido, Presencial) y filtrar estrictamente por las 30 comunas de la Región del Maule.",
      highlights: [
        "Conversión sintáctica automatizada ($1.2M -> $1.200.000)",
        "Soporte para terminología laboral en inglés (WFH, Remote)",
        "Filtro geográfico estricto para las 30 comunas del Maule"
      ]
    },
    4: {
      title: "04. Deduplicación Difusa & Salida Consolidada (clean_existing_csvs.py)",
      desc: "Proceso que consolida todos los CSVs individuales, normaliza los nombres de empresas (removiendo sufijos legales como Ltda/S.A.), agrupa por la tupla (título, empresa, comuna) y conserva la versión del portal de mayor prioridad.",
      highlights: [
        "Procesamiento y deduplicación de +4.600 ofertas en ~4 segundos en memoria",
        "Generación de reportes de auditoría de duplicados y excluidos",
        "Consolidación en ofertas_unificadas.csv con esquema canónico de 17 columnas"
      ]
    }
  };

  const pipelineStepsEn: { [key: number]: { title: string; desc: string; highlights: string[] } } = {
    1: {
      title: "01. Multi-Source Extraction (APIs, HTTP & Playwright)",
      desc: "Decoupled architecture using optimal extraction methods per source: REST APIs for BNE and Get on Board, high-performance HTTP/lxml for Empleos Públicos and ChileTrabajos, and Playwright automation for JS-rendered portals (Trabajando, Laborum).",
      highlights: [
        "Transparent institutional User-Agent: IES-CareerBot/1.0",
        "Ethical random jitter delays (1s to 3s) between requests",
        "Local HTTP caching layer (cache_http.py) with configurable TTL (4h / 24h)"
      ]
    },
    2: {
      title: "02. Incremental Persistence & Early Stopping",
      desc: "Each extracted offer is immediately serialized and appended to individual CSV files on disk (mode='a'). Furthermore, when 100% of the listings on a scraped page already exist in local storage, pagination is terminated early.",
      highlights: [
        "Zero data loss during network hiccups or system suspension",
        "Constant-time disk writes avoiding file rewriting overhead",
        "Incremental scrape runtime slashed from 3 hours to 2-4 minutes"
      ]
    },
    3: {
      title: "03. Transformation & NLP RegEx Engine (extractor_helpers.py)",
      desc: "Centralized regular expression engine parsing unstructured job titles and descriptions to extract explicit salary values, classify workplace modalities (Remote, Hybrid, On-site), and filter strictly across the 30 Maule communes.",
      highlights: [
        "Automated syntactic salary conversion ($1.2M -> $1,200,000 CLP)",
        "Bilingual workplace terminology recognition (WFH, Remote, Presencial)",
        "Strict geographic whitelist for all 30 Maule communes"
      ]
    },
    4: {
      title: "04. In-Memory Fuzzy Deduplication & Unified Output (clean_existing_csvs.py)",
      desc: "Post-processing pipeline that consolidates individual CSVs, normalizes corporate names (stripping legal suffixes like Ltd./S.A.), clusters on (title, company, commune), and retains the highest-priority source record.",
      highlights: [
        "In-memory processing and deduplication of 4,600+ listings in ~4s",
        "Automated generation of audit logs for duplicates and exclusions",
        "Consolidated into ofertas_unificadas.csv with a 17-column canonical schema"
      ]
    }
  };

  const pipelineSteps = locale === "en" ? pipelineStepsEn : pipelineStepsEs;

  const pizarraScreenshots = [
    {
      src: "/images/pizarra-laboral/01-panel-general.jpeg",
      captionEs: "Panel general — 4.662 ofertas activas con clasificación editorial",
      captionEn: "General panel — 4,662 active job postings with editorial classification",
      labelEs: "Vista General",
      labelEn: "General View",
    },
    {
      src: "/images/pizarra-laboral/02-filtro-carrera.jpeg",
      captionEs: "Filtro por carrera 'Técnico Agrícola' — 68 vacantes vigentes",
      captionEn: "Filter by programme 'Técnico Agrícola' — 68 active vacancies",
      labelEs: "Filtrado por Carrera",
      labelEn: "Programme Filter",
    },
    {
      src: "/images/pizarra-laboral/03-modal-editorial.jpeg",
      captionEs: "Modal de Estado Editorial — control de visibilidad y motivo de cambio",
      captionEn: "Editorial Status modal — visibility control with mandatory change reason",
      labelEs: "Estado Editorial",
      labelEn: "Editorial Status",
    },
  ];

  const handlePrevShot = useCallback(() => {
    setLightboxIndex((i) => (i - 1 + pizarraScreenshots.length) % pizarraScreenshots.length);
  }, [pizarraScreenshots.length]);

  const handleNextShot = useCallback(() => {
    setLightboxIndex((i) => (i + 1) % pizarraScreenshots.length);
  }, [pizarraScreenshots.length]);

  useEffect(() => {
    if (pizarraScrollRef.current) {
      pizarraScrollRef.current.scrollTop = 0;
    }
  }, [lightboxIndex, lightboxOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (lightboxOpen && e.key === "ArrowLeft") {
        handlePrevShot();
      } else if (lightboxOpen && e.key === "ArrowRight") {
        handleNextShot();
      }
    };

    if (lightboxOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, handlePrevShot, handleNextShot]);

  const portalMatrixEs = [
    // 7 Portales Activos
    { name: "BNE", motor: "API REST", status: "active", note: "API pública oficial autorizada" },
    { name: "Empleos Públicos", motor: "HTTP / lxml", status: "active", note: "Portal gubernamental público estatal" },
    { name: "Trabaja en el Estado", motor: "ElasticSearch POST", status: "active", note: "Endpoint público optimizado sin renderizado JS" },
    { name: "Trabajando.cl", motor: "Playwright", status: "active", note: "Renderizado headless respetando robots.txt" },
    { name: "Laborum.cl", motor: "Playwright", status: "active", note: "Navegación responsable con delays éticos de 1s a 3s" },
    { name: "ChileTrabajos", motor: "HTTP / BS4", status: "active", note: "Parsing de metadatos JSON-LD estructurados" },
    { name: "Get on Board", motor: "REST API v0", status: "active", note: "Consumo de API REST pública oficial" },
    // 3 Portales Deshabilitados (Redundancia)
    { name: "Buscojobs", motor: "—", status: "disabled", note: "Metabuscador deshabilitado por generar duplicados de portales cubiertos." },
    { name: "Jooble", motor: "—", status: "disabled", note: "Metabuscador deshabilitado que agrega vacantes de terceros ya existentes." },
    { name: "Opcionempleo", motor: "—", status: "disabled", note: "API Careerjet deshabilitada por redundancia en resultados." },
    // 2 Portales Excluidos (Restricción Técnica / Ética)
    { name: "Computrabajo", motor: "—", status: "excluded", note: "AWS WAF bloquea User-Agent institucional; violaría transparencia suplantar navegador (Reglas 2 y 6)." },
    { name: "Indeed", motor: "—", status: "excluded", note: "Cloudflare + Captchas exigen bypasses no permitidos (Regla 6). Exclusión voluntaria." }
  ];

  const portalMatrixEn = [
    // 7 Active Portals
    { name: "BNE", motor: "REST API", status: "active", note: "Authorized official public REST API" },
    { name: "Empleos Públicos", motor: "HTTP / lxml", status: "active", note: "Official state public employment portal" },
    { name: "Trabaja en el Estado", motor: "ElasticSearch POST", status: "active", note: "Optimized public POST endpoint without JS rendering overhead" },
    { name: "Trabajando.cl", motor: "Playwright", status: "active", note: "Headless browser automation strictly complying with robots.txt" },
    { name: "Laborum.cl", motor: "Playwright", status: "active", note: "Responsible scraping with ethical delays between 1s and 3s" },
    { name: "ChileTrabajos", motor: "HTTP / BS4", status: "active", note: "Structured JSON-LD metadata parsing via HTTP" },
    { name: "Get on Board", motor: "REST API v0", status: "active", note: "Official public REST API consumption" },
    // 3 Disabled Portals (Redundancy)
    { name: "Buscojobs", motor: "—", status: "disabled", note: "Meta-search engine disabled to eliminate duplicate postings from covered sources." },
    { name: "Jooble", motor: "—", status: "disabled", note: "Disabled aggregator that scrapes third-party listings already captured." },
    { name: "Opcionempleo", motor: "—", status: "disabled", note: "Careerjet API disabled due to duplicated job results." },
    // 2 Excluded Portals (Technical / Ethical Constraint)
    { name: "Computrabajo", motor: "—", status: "excluded", note: "AWS WAF blocks institutional User-Agent; spoofing browser fingerprint would violate transparency principles (Rules 2 & 6)." },
    { name: "Indeed", motor: "—", status: "excluded", note: "Cloudflare + Captchas require unauthorized bypasses (Rule 6). Voluntary exclusion." }
  ];

  const portalMatrix = locale === "en" ? portalMatrixEn : portalMatrixEs;

  return (
    <div className="space-y-12 mt-12">
      {/* KPI Stat Cards Grid (Compact Layout) */}
      <div>
        <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Performance Metrics & Key Indicators" : "Métricas e Indicadores de Rendimiento"}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-primary">+4.600</div>
                <div className="text-xs text-muted-foreground font-medium">{locale === "en" ? "Consolidated Postings" : "Vacantes Consolidadas"}</div>
                <div className="text-[10px] text-muted-foreground/70">{locale === "en" ? "Active Maule dataset" : "Dataset activo Maule"}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 bg-blue-500/10 rounded-lg text-blue-500 shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-blue-500 whitespace-nowrap">{locale === "en" ? "7 Sources" : "7 Fuentes"}</div>
                <div className="text-xs text-muted-foreground font-medium">{locale === "en" ? "Integrated Portals" : "Portales Integrados"}</div>
                <div className="text-[10px] text-muted-foreground/70">APIs + HTTP + Playwright</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 bg-purple-500/10 rounded-lg text-purple-500 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-purple-500 whitespace-nowrap">{locale === "en" ? "~4 sec" : "~4 seg"}</div>
                <div className="text-xs text-muted-foreground font-medium">{locale === "en" ? "Fuzzy Deduplication" : "Deduplicación Difusa"}</div>
                <div className="text-[10px] text-muted-foreground/70">{locale === "en" ? "In-memory processing" : "Procesamiento en memoria"}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-500 shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-bold text-emerald-500 whitespace-nowrap">100%</div>
                <div className="text-xs text-muted-foreground font-medium">{locale === "en" ? "Audited Ethical Scraping" : "Scraping Ético Auditado"}</div>
                <div className="text-[10px] text-muted-foreground/70">User-Agent & Robots.txt</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Interactive ETL Pipeline Stepper */}
      <div>
        <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Interactive ETL Pipeline" : "Canalización ETL Interactiva"}</h2>
        <Card className="overflow-hidden">
          <CardHeader className="bg-muted/30 border-b pb-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((stepNum) => (
                <Button
                  key={stepNum}
                  variant={activeStep === stepNum ? "default" : "outline"}
                  onClick={() => setActiveStep(stepNum)}
                  className="flex flex-col items-start h-auto py-3 px-4 text-left justify-start"
                >
                  <span className="text-xs opacity-70 font-mono">{locale === "en" ? `Step 0${stepNum}` : `Paso 0${stepNum}`}</span>
                  <span className="text-xs font-bold truncate">
                    {stepNum === 1 && (locale === "en" ? "1. Extraction" : "1. Extracción")}
                    {stepNum === 2 && "2. Append & Stop"}
                    {stepNum === 3 && "3. NLP RegEx"}
                    {stepNum === 4 && (locale === "en" ? "4. Deduplication" : "4. Deduplicación")}
                  </span>
                </Button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-3 text-primary font-semibold text-lg">
              <Zap className="w-5 h-5" />
              {pipelineSteps[activeStep].title}
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm">
              {pipelineSteps[activeStep].desc}
            </p>
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{locale === "en" ? "Key points:" : "Puntos clave:"}</span>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {pipelineSteps[activeStep].highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs bg-muted/50 p-2.5 rounded-lg border">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Real-World Integration: Pizarra Laboral ── */}
      <div>
        <div className="mb-6">
          <h2 className="text-3xl font-bold">
            {locale === "en" ? "Live Production System" : "Sistema en Producción Real"}
          </h2>
          <p className="text-muted-foreground text-sm mt-2 max-w-3xl">
            {locale === "en"
              ? "The consolidated dataset feeds the Pizarra Laboral — the job board panel in CFT San Agustín's institutional intranet. The key challenge identified: assigning each vacancy to the right programme is currently a manual, error-prone process. The proposed next layer would use NLP or RAG to auto-classify postings by career relevance, reducing mismatches and editorial overhead."
              : "El dataset consolidado alimenta la Pizarra Laboral, el panel de vacantes de la intranet institucional del CFT San Agustín. El problema identificado: asignar cada oferta a la carrera correcta es un proceso manual y propenso a errores. La capa propuesta aplicaría NLP o RAG para clasificar automáticamente las vacantes por pertinencia a cada programa, reduciendo asignaciones incorrectas y carga editorial."}
          </p>
          <Badge variant="outline" className="mt-3 text-xs">
            🏛️ CFT San Agustín · {locale === "en" ? "Institutional Intranet (VcM Module)" : "Intranet Institucional (Módulo VcM)"}
          </Badge>
          <Badge variant="outline" className="mt-2 ml-2 text-xs border-purple-500/40 text-purple-700 dark:text-purple-400">
            🤖 {locale === "en" ? "Proposed: NLP / RAG Auto-Classification Layer" : "Propuesto: Capa de Clasificación Automática NLP / RAG"}
          </Badge>
        </div>

        {/* Grid de 3 thumbnails */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {pizarraScreenshots.map((shot, idx) => (
            <button
              key={idx}
              onClick={() => { setLightboxIndex(idx); setLightboxOpen(true); }}
              className="group relative rounded-xl overflow-hidden border hover:border-primary/60 transition-all bg-card focus:outline-none focus:ring-2 focus:ring-primary text-left"
              aria-label={locale === "en" ? shot.labelEn : shot.labelEs}
            >
              <div className="relative w-full h-48 overflow-hidden bg-muted">
                <Image
                  src={shot.src}
                  alt={locale === "en" ? shot.captionEn : shot.captionEs}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <Maximize2 className="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs font-semibold text-foreground">
                  {locale === "en" ? shot.labelEn : shot.labelEs}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">
                  {locale === "en" ? shot.captionEn : shot.captionEs}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Lightbox (estilo unificado con Kimün) ── */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {lightboxOpen && (
            <div
              className="fixed inset-0 z-[100] h-dvh w-screen bg-background/95 backdrop-blur-md flex flex-col items-center justify-between p-3 sm:p-6 animate-in fade-in duration-200"
              onClick={() => setLightboxOpen(false)}
            >
            {/* Modal Header */}
            <div
              className="w-full max-w-[95vw] sm:max-w-[calc(100vw-9rem)] 2xl:max-w-[1600px] flex items-center justify-between gap-3 mb-2 px-2 shrink-0 z-30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Badge variant="secondary" className="text-xs py-0.5 px-2 bg-primary/10 text-primary shrink-0">
                  0{lightboxIndex + 1} / 0{pizarraScreenshots.length}
                </Badge>
                <span className="font-bold text-sm text-foreground truncate">
                  {locale === "en"
                    ? pizarraScreenshots[lightboxIndex].labelEn
                    : pizarraScreenshots[lightboxIndex].labelEs}
                </span>
                <span className="text-xs text-muted-foreground hidden md:inline truncate">
                  ({locale === "en"
                    ? pizarraScreenshots[lightboxIndex].captionEn
                    : pizarraScreenshots[lightboxIndex].captionEs})
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handlePrevShot}
                  className="h-8 w-8 text-xs"
                  title={locale === "en" ? "Previous (←)" : "Anterior (←)"}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleNextShot}
                  className="h-8 w-8 text-xs"
                  title={locale === "en" ? "Next (→)" : "Siguiente (→)"}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="text-xs hidden md:inline-flex"
                >
                  <a href={pizarraScreenshots[lightboxIndex].src} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                    Original HD
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setLightboxOpen(false)}
                  className="h-8 w-8 p-0 hover:bg-muted text-foreground"
                  aria-label={locale === "en" ? "Close" : "Cerrar"}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Scrollable Zoom Image Container */}
            <div
              className="relative w-full max-w-[95vw] sm:max-w-[calc(100vw-9rem)] 2xl:max-w-[1600px] flex-1 min-h-0 rounded-xl border border-border/40 shadow-2xl bg-card/70 flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Floating Prev Button (Left) */}
              <Button
                variant="secondary"
                size="icon"
                onClick={handlePrevShot}
                className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 h-12 w-12 rounded-full bg-background/85 hover:bg-background text-foreground shadow-2xl border border-border/70 hidden sm:flex items-center justify-center transition-all hover:scale-110 backdrop-blur-md"
                title={locale === "en" ? "Previous (←)" : "Anterior (←)"}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              {/* Floating Next Button (Right) */}
              <Button
                variant="secondary"
                size="icon"
                onClick={handleNextShot}
                className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 h-12 w-12 rounded-full bg-background/85 hover:bg-background text-foreground shadow-2xl border border-border/70 hidden sm:flex items-center justify-center transition-all hover:scale-110 backdrop-blur-md"
                title={locale === "en" ? "Next (→)" : "Siguiente (→)"}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>

              {/* Scrollable View for full resolution */}
              <div
                ref={pizarraScrollRef}
                className="w-full h-full overflow-y-auto p-1.5 sm:p-2 scroll-smooth"
              >
                <Image
                  key={lightboxIndex}
                  src={pizarraScreenshots[lightboxIndex].src}
                  alt={locale === "en"
                    ? pizarraScreenshots[lightboxIndex].captionEn
                    : pizarraScreenshots[lightboxIndex].captionEs}
                  width={1920}
                  height={3000}
                  priority
                  unoptimized
                  className="w-full h-auto object-cover object-top rounded-lg shadow-sm"
                />
              </div>
            </div>

            {/* Bottom Controls: Shot Selectors & Shortcuts */}
            <div
              className="flex flex-col items-center gap-1 mt-2 shrink-0 z-30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-center gap-1.5 bg-background/80 backdrop-blur-xs p-1.5 rounded-full border border-border/60 shadow-lg">
                {pizarraScreenshots.map((shot, idx) => (
                  <Button
                    key={idx}
                    size="sm"
                    variant={lightboxIndex === idx ? "default" : "ghost"}
                    onClick={() => setLightboxIndex(idx)}
                    className="h-7 text-xs px-2.5 rounded-full"
                  >
                    0{idx + 1}. {locale === "en" ? shot.labelEn : shot.labelEs}
                  </Button>
                ))}
              </div>
              <span className="text-[11px] text-muted-foreground/80 font-mono hidden sm:inline">
                {locale === "en"
                  ? "Use ← / → keys to navigate · Esc to close"
                  : "Usa las flechas ← / → para navegar · Esc para cerrar"}
              </span>
            </div>
          </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Interactive Live Dataset Explorer */}
      <div>
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <div>
            <h2 className="text-3xl font-bold">{locale === "en" ? "Unified Dataset Explorer" : "Explorador del Dataset Unificado"}</h2>
            <p className="text-muted-foreground text-sm mt-1">
              {locale === "en"
                ? "Interactive simulation of the consolidated dataset (ofertas_unificadas.csv) for the Maule Region."
                : "Simulador interactivo del dataset consolidado (`ofertas_unificadas.csv`) para la Región del Maule."}
            </p>
          </div>
          <Badge variant="outline" className="w-fit">
            {locale === "en"
              ? `Showing ${filteredOffers.length} of ${sampleOffers.length} representative job postings`
              : `Mostrando ${filteredOffers.length} de ${sampleOffers.length} ofertas representativas`}
          </Badge>
        </div>

        {/* Filters Box */}
        <Card className="mb-6">
          <CardContent className="p-4 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
              <input
                type="text"
                placeholder={
                  locale === "en"
                    ? "Search by job title, company or commune (e.g., Developer, Hospital, Talca)..."
                    : "Buscar por cargo, empresa o comuna (ej: Programador, Hospital, Talca)..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-background border rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-muted-foreground font-medium block mb-1">
                  {locale === "en" ? "Portal" : "Portal"}
                </label>
                <select
                  value={portalFilter}
                  onChange={(e) => setPortalFilter(e.target.value)}
                  className="w-full bg-background border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">{locale === "en" ? "All portals" : "Todos los portales"}</option>
                  <option value="BNE">BNE (API)</option>
                  <option value="Empleos Públicos">{locale === "en" ? "Public Employment (Empleos Públicos)" : "Empleos Públicos"}</option>
                  <option value="Trabajando.cl">Trabajando.cl</option>
                  <option value="Laborum">Laborum.cl</option>
                  <option value="ChileTrabajos">ChileTrabajos</option>
                  <option value="Get on Board">Get on Board</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-medium block mb-1">
                  {locale === "en" ? "Commune / Location" : "Comuna"}
                </label>
                <select
                  value={comunaFilter}
                  onChange={(e) => setComunaFilter(e.target.value)}
                  className="w-full bg-background border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">{locale === "en" ? "All communes" : "Todas las comunas"}</option>
                  <option value="talca">Talca</option>
                  <option value="curico">Curicó</option>
                  <option value="linares">Linares</option>
                  <option value="constitucion">Constitución</option>
                  <option value="sanjavier">San Javier</option>
                  <option value="cauquenes">Cauquenes</option>
                  <option value="remoto">{locale === "en" ? "Remote" : "Remoto"}</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground font-medium block mb-1">
                  {locale === "en" ? "Workplace Modality" : "Modalidad"}
                </label>
                <select
                  value={modalidadFilter}
                  onChange={(e) => setModalidadFilter(e.target.value)}
                  className="w-full bg-background border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">{locale === "en" ? "All modalities" : "Todas las modalidades"}</option>
                  <option value="presencial">{locale === "en" ? "On-site" : "Presencial"}</option>
                  <option value="remoto">{locale === "en" ? "Remote" : "Remoto"}</option>
                  <option value="hibrido">{locale === "en" ? "Hybrid" : "Híbrido"}</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredOffers.length === 0 ? (
            <div className="col-span-2 text-center py-12 text-muted-foreground border rounded-lg bg-card">
              {locale === "en"
                ? "No job postings found matching the selected filters."
                : "No se encontraron vacantes con los filtros seleccionados."}
            </div>
          ) : (
            filteredOffers.map((offer) => (
              <Card key={offer.id} className="hover:border-primary/40 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base font-bold line-clamp-1">{offer.titulo}</CardTitle>
                    <Badge variant="secondary" className="text-[10px] shrink-0">{offer.portal}</Badge>
                  </div>
                  <CardDescription className="text-xs font-semibold text-purple-700 dark:text-purple-400">
                    🏢 {offer.empresa}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="outline" className="text-[11px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30">
                      💰 {offer.sueldo}
                    </Badge>
                    <Badge variant="outline" className="text-[11px] bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30">
                      📍 {offer.comuna}
                    </Badge>
                    <Badge variant="outline" className="text-[11px] bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/30">
                      💻 {offer.modalidad}
                    </Badge>
                    <Badge variant="outline" className="text-[11px] bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-500/30">
                      🎓 {offer.carrera}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Ethics & Governance Sources Matrix (All 12 Portals) */}
      <div>
        <h2 className="text-3xl font-bold mb-6">
          {locale === "en" ? "Ethical Scraping & Sources Matrix (12 Portals)" : "Matriz de Scraping Ético y Fuentes (12 Portales)"}
        </h2>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-500" />
              {locale === "en" ? "Sources Status & Regulatory Compliance" : "Estado y Cumplimiento Normativo de Fuentes"}
            </CardTitle>
            <CardDescription>
              {locale === "en" ? "Mandatory Transparent User-Agent:" : "User-Agent Transparente Obligatorio:"} <code>IES-CareerBot/1.0; (+http://www.cftsanagustin.cl)</code>
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-muted/50 text-muted-foreground border-b">
                <tr>
                  <th className="p-3">{locale === "en" ? "Portal" : "Portal"}</th>
                  <th className="p-3">{locale === "en" ? "Technical Engine" : "Motor Técnico"}</th>
                  <th className="p-3">{locale === "en" ? "Status" : "Estado"}</th>
                  <th className="p-3">{locale === "en" ? "Ethical Criterion / Data Governance" : "Criterio Ético / Gobernanza de Datos"}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {portalMatrix.map((item) => (
                  <tr 
                    key={item.name} 
                    className={
                      item.status === "excluded" 
                        ? "bg-rose-500/10 dark:bg-rose-500/5" 
                        : item.status === "disabled" 
                        ? "bg-amber-500/10 dark:bg-amber-500/5" 
                        : ""
                    }
                  >
                    <td className={`p-3 font-bold ${item.status !== "active" ? "opacity-80" : ""}`}>{item.name}</td>
                    <td className={`p-3 ${item.status !== "active" ? "opacity-80" : ""}`}>{item.motor}</td>
                    <td className="p-3">
                      {item.status === "active" && (
                        <Badge className="bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/30 border-0 font-semibold">
                          {locale === "en" ? "Active" : "Activo"}
                        </Badge>
                      )}
                      {item.status === "excluded" && (
                        <Badge className="bg-rose-600 text-white dark:bg-rose-900/80 dark:text-rose-200 border-0 font-semibold">
                          {locale === "en" ? "Excluded" : "Excluido"}
                        </Badge>
                      )}
                      {item.status === "disabled" && (
                        <Badge variant="outline" className="bg-amber-500/20 text-amber-900 dark:text-amber-300 border-amber-500/50 dark:border-amber-500/30 font-semibold">
                          {locale === "en" ? "Disabled" : "Deshabilitado"}
                        </Badge>
                      )}
                    </td>
                    <td className={`p-3 ${
                      item.status === "excluded" 
                        ? "text-rose-800 dark:text-rose-300 font-medium" 
                        : item.status === "disabled" 
                        ? "text-amber-900 dark:text-amber-200/90 font-medium" 
                        : "text-muted-foreground"
                    }`}>
                      {item.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
