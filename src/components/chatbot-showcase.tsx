"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Server,
  Brain,
  Zap,
  CheckCircle2,
  Search
} from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function ChatbotShowcaseSection() {
  const { locale } = useLanguage();
  const [activeStep, setActiveStep] = useState(1);

  const pipelineStepsEs: { [key: number]: { title: string; desc: string; highlights: string[] } } = {
    1: {
      title: "01. Búsqueda Difusa & Normalización (RapidFuzz & Pandas)",
      desc: "Limpieza del texto introducido por el ciudadano, filtrado de caracteres especiales y aplicación de algoritmos de coincidencia sintáctica difusa (fuzzy matching) para tolerar erratas o variaciones en nombres de ayuntamientos y trámites.",
      highlights: [
        "Tolerancia a erratas tipográficas ciudadanas",
        "Normalización sintáctica inmediata en DataFrames",
        "Filtrado previo a la búsqueda semántica"
      ]
    },
    2: {
      title: "02. Indexación & Recuperación Vectorial (FAISS)",
      desc: "Conversión de consultas a embeddings vectoriales y búsqueda por distancia en el índice FAISS en memoria, recuperando instantáneamente los trámites y departamentos administrativamente más afines.",
      highlights: [
        "Búsqueda vectorial en milisegundos en memoria",
        "Indexación de trámites y departamentos de Bizkaia",
        "Recuperación k-NN de alta precisión semántica"
      ]
    },
    3: {
      title: "03. Clasificación Contextual (Transformers & Intent Detection)",
      desc: "Modelo de lenguaje enfocado en comprender la intención del usuario y clasificar automáticamente si la pregunta se refiere a un ayuntamiento específico, un departamento o un trámite administrativo.",
      highlights: [
        "Desambiguación inteligente del contexto administrativo",
        "Clasificación jerárquica: Ayuntamiento vs Dpto vs Trámite",
        "Estructuración de intents con contexto enriquecido"
      ]
    },
    4: {
      title: "04. Despliegue Local & Interfaz Gráfica (Gradio & Python)",
      desc: "Interfaz conversacional interactiva desarrollada en Gradio. El proyecto incluye un script instalador autónomo que prepara el entorno virtual Python y descarga los modelos para ejecutarse 100% offline.",
      highlights: [
        "Interfaz web interactiva conversacional en Gradio",
        "Script de instalación automatizado para ejecución local",
        "Privacidad total de datos sin dependencia de la nube"
      ]
    }
  };

  const pipelineStepsEn: { [key: number]: { title: string; desc: string; highlights: string[] } } = {
    1: {
      title: "01. Fuzzy Matching & Normalization (RapidFuzz & Pandas)",
      desc: "Citizen query text normalization, special character stripping, and fuzzy syntactic matching to handle typos, slang, and naming variations across municipalities and procedures.",
      highlights: [
        "Typo and spelling error tolerance for citizen queries",
        "Instant vector-ready DataFrame string preprocessing",
        "Pre-filtering stage prior to dense semantic vector search"
      ]
    },
    2: {
      title: "02. Vector Indexing & Semantic Retrieval (FAISS)",
      desc: "Converts queries into dense vector embeddings and performs L2/cosine distance lookups against an in-memory FAISS index, instantly retrieving top-k related municipal departments and procedures.",
      highlights: [
        "Sub-millisecond in-memory vector similarity searches",
        "Indexed municipal catalog of Bizkaia procedures and services",
        "High-precision semantic k-NN candidate retrieval"
      ]
    },
    3: {
      title: "03. Contextual Intent Classification (Transformers)",
      desc: "Specialized language model pipeline assessing user intent to accurately classify whether the inquiry targets a town hall, administrative division, or civic procedure.",
      highlights: [
        "Intelligent administrative context disambiguation",
        "Hierarchical classification: Municipality vs Department vs Procedure",
        "Enriched query context payload generation"
      ]
    },
    4: {
      title: "04. Local Deployment & Web UI (Gradio & Python)",
      desc: "Interactive conversational interface built with Gradio. Includes a self-contained installation script that automates virtual environment setup and model pre-loading for 100% offline execution.",
      highlights: [
        "Gradio conversational web application",
        "One-click automated setup script for local execution",
        "Absolute data privacy with zero cloud dependencies"
      ]
    }
  };

  const pipelineSteps = locale === "en" ? pipelineStepsEn : pipelineStepsEs;

  return (
    <div className="space-y-12 mb-12">
      {/* Metric Stat Cards Grid (A) */}
      <div>
        <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Project Metrics & Indicators" : "Métricas e Indicadores del Proyecto"}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors overflow-hidden">
            <CardContent className="p-4 flex items-center gap-3 min-w-0">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary shrink-0">
                <Brain className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1 overflow-hidden" title="Motor NLP - Clasificación Contextual con Transformers">
                <div className="text-sm sm:text-base xl:text-lg font-bold text-primary leading-tight truncate">{locale === "en" ? "NLP Engine" : "Motor NLP"}</div>
                <div className="text-xs text-muted-foreground font-medium truncate">{locale === "en" ? "Contextual Classification" : "Clasificación Contextual"}</div>
                <div className="text-[10px] text-muted-foreground/70 truncate">Transformers & Intent Detection</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors overflow-hidden">
            <CardContent className="p-4 flex items-center gap-3 min-w-0">
              <div className="p-2.5 bg-blue-500/10 rounded-lg text-blue-500 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1 overflow-hidden" title="Búsqueda FAISS - Búsqueda Vectorial Ultra-Rápida">
                <div className="text-sm sm:text-base xl:text-lg font-bold text-blue-500 leading-tight truncate">{locale === "en" ? "FAISS Search" : "Búsqueda FAISS"}</div>
                <div className="text-xs text-muted-foreground font-medium truncate">{locale === "en" ? "Vector Indexing" : "Indexación Vectorial"}</div>
                <div className="text-[10px] text-muted-foreground/70 truncate">{locale === "en" ? "Embeddings for Services & Dpts" : "Embeddings de Trámites & Dptos"}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors overflow-hidden">
            <CardContent className="p-4 flex items-center gap-3 min-w-0">
              <div className="p-2.5 bg-purple-500/10 rounded-lg text-purple-500 shrink-0">
                <Search className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1 overflow-hidden" title="RapidFuzz - Coincidencia Difusa y Tolerancia a Erratas">
                <div className="text-sm sm:text-base xl:text-lg font-bold text-purple-500 leading-tight truncate">RapidFuzz</div>
                <div className="text-xs text-muted-foreground font-medium truncate">{locale === "en" ? "Fuzzy Matching" : "Coincidencia Difusa"}</div>
                <div className="text-[10px] text-muted-foreground/70 truncate">{locale === "en" ? "Citizen Typo Tolerance" : "Tolerancia a Erratas Ciudadanas"}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors overflow-hidden">
            <CardContent className="p-4 flex items-center gap-3 min-w-0">
              <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-500 shrink-0">
                <Server className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1 overflow-hidden" title="100% Local - Ejecución Offline con Gradio e Instalador Python">
                <div className="text-sm sm:text-base xl:text-lg font-bold text-emerald-500 leading-tight truncate">100% Local</div>
                <div className="text-xs text-muted-foreground font-medium truncate">{locale === "en" ? "Offline Execution" : "Ejecución Offline"}</div>
                <div className="text-[10px] text-muted-foreground/70 truncate">{locale === "en" ? "Gradio UI & Python Setup" : "Interfaz Gradio & Python Setup"}</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Interactive AI Pipeline Stepper (C) */}
      <div>
        <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Artificial Intelligence Pipeline" : "Canalización de Inteligencia Artificial"}</h2>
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
                    {stepNum === 1 && (locale === "en" ? "1. Fuzzy Logic" : "1. Lógica Difusa")}
                    {stepNum === 2 && (locale === "en" ? "2. Vector FAISS" : "2. FAISS Vectorial")}
                    {stepNum === 3 && "3. Transformers"}
                    {stepNum === 4 && "4. Gradio & Local"}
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
    </div>
  );
}
