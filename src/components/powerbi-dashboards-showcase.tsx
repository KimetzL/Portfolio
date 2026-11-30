"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ExternalLink,
  Database,
  Globe,
  Zap,
  CheckCircle2
} from "lucide-react";
import { useLanguage } from "@/context/language-context";

export function PowerBIDashboardsSection() {
  const { locale } = useLanguage();
  const [activeTab, setActiveTab] = useState(1);

  const dashboards = [
    {
      id: 1,
      title: locale === "en" ? "Communications, Inquiries, Complaints and Suggestions" : "Comunicaciones, Consultas, Quejas y Sugerencias",
      description: locale === "en" ? "Citizen communications tracking system and inquiry management" : "Sistema de seguimiento de comunicaciones ciudadanas y gestión de solicitudes",
      src: "https://app.powerbi.com/view?r=eyJrIjoiNGIwNWM4MjEtMjJmZi00ZDJlLTg2N2EtNjQzMjhhYmIwNmZiIiwidCI6IjczZDE3ZDMzLTE4YTktNDJjZC04Yzc4LTc0ZDZjZjZkN2RjNSIsImMiOjl9&pageName=cb1fe6884b4f452a84ac"
    },
    {
      id: 2,
      title: locale === "en" ? "Transparency Portal Statistics" : "Estadísticas del portal de transparencia",
      description: locale === "en" ? "Traffic analytics and web performance metrics for the Gardentasuna portal" : "Análisis de tráfico y métricas de rendimiento del sitio web Gardentasuna",
      src: "https://app.powerbi.com/view?r=eyJrIjoiODlkYzBhZjctMjZjOC00ZGI0LTkzYTQtZTRhZmM4NjU2YzRkIiwidCI6IjczZDE3ZDMzLTE4YTktNDJjZC04Yzc4LTc0ZDZjZjZkN2RjNSIsImMiOjl9&pageName=cb1fe6884b4f452a84ac"
    },
    {
      id: 3,
      title: locale === "en" ? "Citizen Service Centers & Offices Map" : "Mapa de Oficinas y Atención Ciudadana",
      description: locale === "en" ? "Interactive geographical visualization of citizen assistance offices and points of contact" : "Visualización geográfica interactiva de las oficinas y puntos de atención",
      src: "https://app.powerbi.com/view?r=eyJrIjoiNzA5MTZkYjgtY2JhYS00MWQ4LWFiMTctNGFmMGNmMDMxNWRiIiwidCI6IjczZDE3ZDMzLTE4YTktNDJjZC04Yzc4LTc0ZDZjZjZkN2RjNSIsImMiOjl9&pageName=5c18373603eff3c5e8c7"
    }
  ];

  const currentDashboard = dashboards.find((d) => d.id === activeTab) || dashboards[0];

  return (
    <div className="space-y-12">
      {/* Metric Stat Cards Grid */}
      <div>
        <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Project Metrics & Indicators" : "Métricas e Indicadores del Proyecto"}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-lg text-primary shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div className="min-w-0" title="3 Dashboards Interactivos en Vivo (Comunicaciones, Web y Mapa)">
                <div className="text-base sm:text-lg xl:text-xl font-bold text-primary leading-tight whitespace-nowrap">3 Dashboards</div>
                <div className="text-xs text-muted-foreground font-medium truncate">{locale === "en" ? "Interactive Live" : "Interactivos en Vivo"}</div>
                <div className="text-[10px] text-muted-foreground/70 truncate">{locale === "en" ? "Communications, Web & Map" : "Comunicaciones, Web y Mapa"}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 bg-blue-500/10 rounded-lg text-blue-500 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div className="min-w-0" title="+15 Informes Renovados (Estandarización Gardentasuna)">
                <div className="text-base sm:text-lg xl:text-xl font-bold text-blue-500 leading-tight whitespace-nowrap">{locale === "en" ? "+15 Reports" : "+15 Informes"}</div>
                <div className="text-xs text-muted-foreground font-medium truncate">{locale === "en" ? "Redesigned Dashboards" : "Diseño Renovado"}</div>
                <div className="text-[10px] text-muted-foreground/70 truncate">{locale === "en" ? "Gardentasuna Standardization" : "Estandarización Gardentasuna"}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 bg-purple-500/10 rounded-lg text-purple-500 shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div className="min-w-0" title="100% Datos Abiertos DFB (Open Data Bizkaia)">
                <div className="text-base sm:text-lg xl:text-xl font-bold text-purple-500 leading-tight whitespace-nowrap">100%</div>
                <div className="text-xs text-muted-foreground font-medium truncate">{locale === "en" ? "Bizkaia Open Data" : "Datos Abiertos DFB"}</div>
                <div className="text-[10px] text-muted-foreground/70 truncate">Open Data Bizkaia</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 border-primary/20 hover:border-primary/40 transition-colors">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 rounded-lg text-emerald-500 shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="min-w-0" title="Design System - Usabilidad Unificada (Coherencia visual y navegación limpia)">
                <div className="text-base sm:text-lg xl:text-xl font-bold text-emerald-500 leading-tight whitespace-nowrap">Design System</div>
                <div className="text-xs text-muted-foreground font-medium truncate">{locale === "en" ? "Unified Usability" : "Usabilidad Unificada"}</div>
                <div className="text-[10px] text-muted-foreground/70 truncate">{locale === "en" ? "Visual consistency & UX" : "Coherencia visual & UX"}</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Interactive Live Selector Tabs */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-bold">{locale === "en" ? "Interactive Live Dashboards" : "Dashboards Interactivos en Vivo"}</h2>
            <p className="text-muted-foreground text-sm mt-1">
              {locale === "en" ? "Select one of the embedded dynamic panels to explore the data in real time." : "Selecciona uno de los paneles dinámicos embebidos para explorar los datos en tiempo real."}
            </p>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => window.open(currentDashboard.src, '_blank')}
            className="w-fit shrink-0"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            {locale === "en" ? "Open in Power BI" : "Abrir en Power BI"}
          </Button>
        </div>

        <Card className="overflow-hidden">
          <CardHeader className="bg-muted/30 border-b pb-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {dashboards.map((dash) => (
                <Button
                  key={dash.id}
                  variant={activeTab === dash.id ? "default" : "outline"}
                  onClick={() => setActiveTab(dash.id)}
                  className="flex flex-col items-start h-auto py-3 px-4 text-left justify-start"
                >
                  <span className="text-[10px] opacity-75 uppercase font-mono tracking-wider">Dashboard 0{dash.id}</span>
                  <span className="text-xs font-bold truncate w-full">
                    {dash.id === 1 && (locale === "en" ? "Communications & Complaints" : "Comunicaciones & Quejas")}
                    {dash.id === 2 && (locale === "en" ? "Web Statistics" : "Estadísticas Web")}
                    {dash.id === 3 && (locale === "en" ? "Offices Map" : "Mapa de Oficinas")}
                  </span>
                </Button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-4 border-b bg-muted/10">
              <h3 className="font-bold text-base">{currentDashboard.title}</h3>
              <p className="text-xs text-muted-foreground">{currentDashboard.description}</p>
            </div>
            <div className="aspect-video bg-muted flex items-center justify-center relative">
              <iframe 
                key={currentDashboard.id}
                title={currentDashboard.title}
                width="100%" 
                height="100%" 
                src={currentDashboard.src}
                frameBorder="0" 
                allowFullScreen={true}
                className="w-full h-full"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
