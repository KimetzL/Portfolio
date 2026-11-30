"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  Calendar,
  User,
  Code,
  Database,
  Shield,
  Globe,
  Server,
  Brain,
  Lock,
  Terminal,
  Zap,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { getProjectById, getProjects } from "@/data/projects";
import { ProjectImage } from "@/components/project-image";
import { KimunDashboardShowcase } from "@/components/kimun-dashboard-showcase";
import { LinkedInRecruiterShowcase } from "@/components/linkedin-recruiter-showcase";
import { JobEngineShowcaseSection } from "@/components/job-engine-showcase";
import { ChatbotShowcaseSection } from "@/components/chatbot-showcase";
import { PowerBIDashboardsSection } from "@/components/powerbi-dashboards-showcase";
import { KimunShowcaseSection } from "@/components/kimun-showcase";

const getIcon = (tech: string) => {
  const iconMap: Record<string, React.ReactNode> = {
    Python: <Code className="w-4 h-4" />,
    React: <Globe className="w-4 h-4" />,
    PowerBI: <Database className="w-4 h-4" />,
    TensorFlow: <Brain className="w-4 h-4" />,
    Metasploit: <Shield className="w-4 h-4" />,
    Burp: <Lock className="w-4 h-4" />,
    Docker: <Server className="w-4 h-4" />,
    Linux: <Terminal className="w-4 h-4" />,
    PHP: <Code className="w-4 h-4" />,
    Nodejs: <Server className="w-4 h-4" />,
    Wireshark: <Lock className="w-4 h-4" />,
    Pandas: <Database className="w-4 h-4" />,
    Faiss: <Brain className="w-4 h-4" />,
    Rapidfuzz: <Code className="w-4 h-4" />,
    Transformers: <Brain className="w-4 h-4" />,
    Gradio: <Globe className="w-4 h-4" />,
    OSINT: <Shield className="w-4 h-4" />,
    Pentesting: <Lock className="w-4 h-4" />,
    Ubuntu: <Terminal className="w-4 h-4" />,
    VPN: <Shield className="w-4 h-4" />,
    Suricata: <Shield className="w-4 h-4" />,
    "GitHub Actions": <Github className="w-4 h-4" />,
    JavaScript: <Code className="w-4 h-4" />,
    "Chrome Extensions MV3": <Globe className="w-4 h-4" />,
    "Chrome Storage API": <Database className="w-4 h-4" />,
    MutationObserver: <Zap className="w-4 h-4" />,
    "HTML5 / CSS3": <Globe className="w-4 h-4" />,
  };
  return iconMap[tech] || <Code className="w-4 h-4" />;
};


export function ProjectDetailClient() {
  const { locale, t } = useLanguage();
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  
  const project = getProjectById(Number(projectId), locale);

  // Navegación cíclica entre proyectos anterior / siguiente
  const allProjects = getProjects(locale);
  const currentIndex = allProjects.findIndex((p) => p.id === Number(projectId));
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  // Barra de progreso de lectura suave con aceleración por resorte (Spring physics)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  // Función para manejar la vista previa del PDF de Ciberseguridad
  const handlePreviewCybersecurityPDF = () => {
    const pdfUrl = "/documents/Informe Ciberseguridad DeiviGo.pdf";
    window.open(pdfUrl, '_blank');
  };

  // Función para manejar la descarga del PDF de Ciberseguridad
  const handleDownloadCybersecurityPDF = () => {
    const pdfUrl = "/documents/Informe Ciberseguridad DeiviGo.pdf";
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'Informe Ciberseguridad DeiviGo.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Función para manejar la vista previa del PDF del Renove
  const handlePreviewRenovePDF = () => {
    const pdfUrl = "/documents/Renove PowerBI.pdf";
    window.open(pdfUrl, '_blank');
  };

  // Función para manejar la descarga del PDF del Renove
  const handleDownloadRenovePDF = () => {
    const pdfUrl = "/documents/Renove PowerBI.pdf";
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'Renove PowerBI.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!project) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">{locale === "en" ? "Project Not Found" : "Proyecto No Encontrado"}</h1>
          <Button onClick={() => router.push('/')}>{locale === "en" ? "Back to Home" : "Volver al Inicio"}</Button>
        </div>
      </div>
    );
  }

  // La imagen de banner usa la variante panorámica si existe, o la imagen estándar como fallback
  // Declarado después del guard para que TypeScript sepa que project no es undefined
  const bannerImage: string = project.imageWide ?? project.image;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Reading Progress Bar (Fixed Top) */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-blue-500 to-emerald-400 origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <Navigation />

      {/* Project Header */}
      <section className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Responsive Banner Image First */}
            <div className="w-full h-[260px] sm:h-[340px] md:h-[400px] lg:h-[440px] relative bg-muted rounded-2xl overflow-hidden shadow-xl border border-border/60 group mb-8">
              <ProjectImage 
                src={bannerImage} 
                alt={project.title}
                priority
                sizes="(max-width: 1200px) 100vw, 1200px"
                className={`object-cover ${project.bannerPosition ?? "object-center"} group-hover:scale-105 transition-transform duration-500`}
              />
            </div>

            {/* Title & Info Section Below Image */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="flex items-center gap-1.5 py-1 px-3">
                      {getIcon(tech)}
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{locale === "en" ? "Technical Specs" : "Ficha Técnica"}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-primary shrink-0" />
                      <span>{project.startDate} - {project.endDate}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <User className="w-4 h-4 text-primary shrink-0" />
                      <span>{project.client}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Code className="w-4 h-4 text-primary shrink-0" />
                      <span>{project.category}</span>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="space-y-3">
                  <div className="flex gap-2">
                    {project.demoUrl && projectId !== "4" && (
                      <Button size="sm" asChild className="flex-1">
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          {locale === "en" ? "Video Demo" : "Demo en Video"}
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button size="sm" variant="outline" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                  {/* Status badge for production/intranet projects (e.g. Kimün) */}
                  {project.statusBadge && !project.githubUrl && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span className="font-medium leading-relaxed">{project.statusBadge}</span>
                    </div>
                  )}
                  {/* Confidential notice for projects without public repo */}
                  {(project.isConfidential || (project.confidentialNotice && !project.githubUrl)) && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-800 dark:text-amber-300">
                      <Lock className="w-4 h-4 mt-0.5 shrink-0 text-amber-500" />
                      <span className="leading-relaxed">
                        {project.confidentialNotice || (locale === "en" ? "Protected code and data for internal institutional use." : "Código y datos protegidos para uso interno institucional.")}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Content */}
      <section className="py-12 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-12"
          >
            {/* Overview */}
            <div>
              <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Project Overview" : "Descripción General"}</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="prose prose-invert max-w-none">
                    {project.longDescription.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="mb-4 text-muted-foreground leading-relaxed whitespace-pre-line">
                        {paragraph.trim()}
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Video Teaser Section - Only for Project 4 - right after overview */}
            {projectId === "4" && (
              <div>
                <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Kimün Trailer" : "Tráiler de Kimün"}</h2>
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <p className="text-muted-foreground">
                        {locale === "en"
                          ? "Audiovisual presentation teaser for the Kimün platform developed for CFT San Agustín."
                          : "Teaser audiovisual de presentación de la plataforma Kimün desarrollada para el CFT San Agustín."}
                      </p>
                      {/* YouTube Video Player */}
                      <div className="relative w-full overflow-hidden rounded-lg shadow-xl bg-black">
                        <div className="relative" style={{ paddingBottom: '56.25%' }}>
                          <iframe
                            className="absolute top-0 left-0 w-full h-full"
                            src="https://www.youtube.com/embed/p0ptiThtMYI"
                            title={locale === "en" ? "Kimün Platform Trailer" : "Tráiler de la plataforma Kimün"}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        </div>
                      </div>
                      {/* Key Features Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        <div className="flex items-start space-x-3">
                          <div className="bg-blue-500/10 rounded-full p-2 mt-1">
                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{locale === "en" ? "Intranet-Integrated" : "Integrado en la Intranet"}</h4>
                            <p className="text-sm text-muted-foreground">{locale === "en" ? "Seamless unified access for all institutional staff and faculty" : "Acceso ágil y unificado para empleados y docentes institucionales"}</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-purple-500/10 rounded-full p-2 mt-1">
                            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{locale === "en" ? "6-Phase Guided Wizard" : "Wizard Guiado en 6 Fases"}</h4>
                            <p className="text-sm text-muted-foreground">{locale === "en" ? "Step-by-step formulation linked to UN SDG targets" : "Formulación paso a paso con vinculación a metas ODS"}</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-emerald-500/10 rounded-full p-2 mt-1">
                            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{locale === "en" ? "Approval Cycle & Roles" : "Ciclo de Aprobación & Roles"}</h4>
                            <p className="text-sm text-muted-foreground">{locale === "en" ? "RBAC access control and supervisory workflow with observation feedback" : "Control de acceso RBAC y flujo de supervisión con observaciones"}</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-amber-500/10 rounded-full p-2 mt-1">
                            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{locale === "en" ? "Analytics & Guided Tours" : "Analítica y Tours Guiados"}</h4>
                            <p className="text-sm text-muted-foreground">{locale === "en" ? "Impact dashboards and interactive onboarding tours with Shepherd.js" : "Dashboards de impacto y tours interactivos con Shepherd.js"}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}


            {/* Interactive Showcase Section - Only for Project 5 */}
            {projectId === "5" && (
              <JobEngineShowcaseSection />
            )}

            {/* Interactive Dashboards & Metrics Section - Only for Project 1 */}
            {projectId === "1" && (
              <PowerBIDashboardsSection />
            )}

            {/* Interactive Showcase Section - Only for Project 2 */}
            {projectId === "2" && (
              <ChatbotShowcaseSection />
            )}

            {/* Video Demo Section - Only for Project 2 */}
            {projectId === "2" && (
              <div>
                <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Chatbot Demonstration" : "Demostración del Chatbot"}</h2>
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <p className="text-muted-foreground">
                        {locale === "en" 
                          ? "Explore the capabilities of the administrative AI chatbot developed for Diputación Foral de Bizkaia."
                          : "Explora las capacidades del chatbot administrativo desarrollado para la Diputación Foral de Bizkaia."}
                      </p>
                      
                      {/* YouTube Video Player */}
                      <div className="relative w-full overflow-hidden rounded-lg shadow-xl bg-black">
                        <div className="relative" style={{ paddingBottom: '56.25%' }}>
                          <iframe
                            className="absolute top-0 left-0 w-full h-full"
                            src="https://www.youtube.com/embed/v2g-4adlr4k?si=opA0p6OGpMATycP5"
                            title={locale === "en" ? "Administrative Chatbot Demonstration" : "Demostración del Chatbot Administrativo"}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        </div>
                      </div>
                      
                      {/* Key Features Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        <div className="flex items-start space-x-3">
                          <div className="bg-blue-500/10 rounded-full p-2 mt-1">
                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{locale === "en" ? "Natural Interaction" : "Interacción Natural"}</h4>
                            <p className="text-sm text-muted-foreground">{locale === "en" ? "Smooth and intuitive conversation with citizens" : "Conversación fluida e intuitiva con los usuarios"}</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-emerald-500/10 rounded-full p-2 mt-1">
                            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{locale === "en" ? "Accurate Answers" : "Respuestas Precisas"}</h4>
                            <p className="text-sm text-muted-foreground">{locale === "en" ? "Up-to-date municipal and department data" : "Información municipal y departamental actualizada"}</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-purple-500/10 rounded-full p-2 mt-1">
                            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{locale === "en" ? "Flexible Configuration" : "Configuración Flexible"}</h4>
                            <p className="text-sm text-muted-foreground">{locale === "en" ? "Adaptable to various query types and formats" : "Adaptable a diferentes consultas y formatos"}</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="bg-amber-500/10 rounded-full p-2 mt-1">
                            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{locale === "en" ? "Fast & Efficient" : "Rápido y Eficiente"}</h4>
                            <p className="text-sm text-gray-600 dark:text-muted-foreground">{locale === "en" ? "Instant responses 24/7" : "Respuestas inmediatas 24/7"}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* PowerBI Renovation Section - Only for Project 1 */}
            {projectId === "1" && project.hasRenovation && (
              <div>
                <h2 className="text-3xl font-bold mb-4">{locale === "en" ? "Power BI Renovation - Design System Implementation" : "Renove PowerBI - Design System Implementation"}</h2>
                
                <Card className="mb-6">
                  <CardContent className="py-4 px-5">
                    <p className="text-muted-foreground leading-relaxed">
                      {locale === "en"
                        ? "As part of this project's evolution, I implemented a comprehensive Design System to standardize the visual identity and usability across all Power BI dashboards. This redesign unified color palettes, typography, visual components, and interaction patterns, delivering a consistent and professional experience across all institutional reports."
                        : "Como parte de la evolución de este proyecto, he implementado un completo \"Design System\" para unificar la apariencia y funcionalidad de todos los dashboards PowerBI. Esta renovación ha permitido estandarizar colores, tipografías, componentes visuales y patrones de interacción, creando una experiencia coherente y profesional en todos los informes."}
                    </p>
                  </CardContent>
                </Card>
                
                {/* GIFs Grid */}
                <div className="mb-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { 
                        name: locale === "en" ? "Budgets" : "Presupuestos", 
                        description: locale === "en" ? "DFB budgets broken down by revenues and expenditures" : "Presupuestos de la Diputación Foral de Bizkaia separados en Ingresos y Gastos", 
                        fileName: "Presupuestos" 
                      },
                      { 
                        name: locale === "en" ? "Staff Distribution" : "Distribución de la Plantilla", 
                        description: locale === "en" ? "Headcount distribution across departments and gender" : "Distribución de la plantilla por departamentos y género", 
                        fileName: "Distribucion" 
                      },
                      { 
                        name: locale === "en" ? "Topics Analysis" : "Temas", 
                        description: locale === "en" ? "Analysis of citizen inquiry topics in OpenData Bizkaia" : "Análisis de temas sobre los que se consulta en OpenData Bizkaia", 
                        fileName: "Temas" 
                      },
                      { 
                        name: locale === "en" ? "Visits & Downloads" : "Visitas y Descargas", 
                        description: locale === "en" ? "Web visits and dataset downloads in OpenData Bizkaia" : "Visitas y descargas en OpenData Bizkaia", 
                        fileName: "Visitas" 
                      },
                      { 
                        name: locale === "en" ? "Requests" : "Solicitudes", 
                        description: locale === "en" ? "Volume and classification of citizen requests received" : "Número de solicitudes recibidas", 
                        fileName: "Solicitudes" 
                      },
                      { 
                        name: locale === "en" ? "Workforce Positions" : "Puestos de trabajo", 
                        description: locale === "en" ? "Job and public employment positions catalog in DFB" : "Puestos de trabajo de la Diputación Foral de Bizkaia", 
                        fileName: "Puestos" 
                      }
                    ].map((gif, index) => (
                      <motion.div
                        key={gif.fileName}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                      >
                        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                          <div className="aspect-video bg-muted relative group">
                            <ProjectImage 
                              src={`/images/${gif.fileName}.gif`}
                              alt={`${gif.name} - ${locale === "en" ? "Power BI Transformation" : "Transformación PowerBI"}`}
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-2 right-2">
                              <Badge variant="secondary" className="text-xs">
                                {locale === "en" ? "Before / After" : "Antes/Después"}
                              </Badge>
                            </div>
                          </div>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base">{gif.name}</CardTitle>
                            <CardDescription className="text-sm">
                              {gif.description}
                            </CardDescription>
                          </CardHeader>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Complete Renovation Report */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-5 h-5" />
                      {locale === "en" ? "Complete Renovation Report" : "Informe Completo del Renove"}
                    </CardTitle>
                    <CardDescription>
                      {locale === "en" 
                        ? "Comprehensive technical documentation detailing the Design System implementation" 
                        : "Documentación técnica completa del proceso de implementación del Design System"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="prose prose-invert max-w-none">
                      <p className="text-muted-foreground leading-relaxed">
                        {locale === "en"
                          ? "This report details the end-to-end modernization of Power BI dashboards through the implementation of a unified Design System for Diputación Foral de Bizkaia. It includes Before & After comparisons demonstrating the evolution towards cleaner, standardized visualizations."
                          : "Este informe detalla el proceso completo de renovación de los dashboards PowerBI a través de la implementación de un Design System unificado para la Diputación Foral de Bizkaia. Incluye un Antes y un Después para ver como han cambiado las visualizaciones y como tienen todos una estructura homogénea."}
                      </p>
                    </div>
                    
                    {/* PDF Preview Section */}
                    <div className="relative bg-muted/50 rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-semibold">Renove PowerBI</h3>
                        <p className="text-muted-foreground max-w-md">
                          {locale === "en" ? "Full Design System implementation technical documentation" : "Documentación completa del Design System implementation"}
                        </p>
                        <div className="flex gap-2 justify-center">
                          <Button size="sm" variant="outline" onClick={handlePreviewRenovePDF}>
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            {locale === "en" ? "Preview" : "Vista Previa"}
                          </Button>
                          <Button size="sm" onClick={handleDownloadRenovePDF}>
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            {locale === "en" ? "Download PDF" : "Descargar PDF"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* PDF Report Section - Only for Project 3 */}
            {projectId === "3" && (
              <div>
                <h2 className="text-3xl font-bold mb-6">{locale === "en" ? "Full Technical Report" : "Informe Técnico Completo"}</h2>
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <p className="text-muted-foreground">
                        {locale === "en"
                          ? "Explore the full technical report detailing all audit findings, network configs, hardening benchmarks, and security recommendations."
                          : "Explora el informe técnico completo con toda la documentación, configuraciones, resultados y recomendaciones desarrolladas durante el proyecto."}
                      </p>
                      
                      {/* PDF Carousel Simulation */}
                      <div className="relative bg-muted/50 rounded-lg p-8 min-h-[600px] flex items-center justify-center">
                        <div className="text-center space-y-4">
                          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <h3 className="text-xl font-semibold">{locale === "en" ? "Cybersecurity Report" : "Informe de Ciberseguridad"}</h3>
                          <p className="text-muted-foreground max-w-md">
                            {locale === "en" 
                              ? "Comprehensive technical documentation of the bootcamp project for Deiviator" 
                              : "Documentación técnica completa del proyecto bootcamp para Deiviator"}
                          </p>
                          <div className="flex gap-2 justify-center">
                            <Button size="sm" variant="outline" onClick={handlePreviewCybersecurityPDF}>
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                              {locale === "en" ? "Preview" : "Vista Previa"}
                            </Button>
                            <Button size="sm" onClick={handleDownloadCybersecurityPDF}>
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                              {locale === "en" ? "Download PDF" : "Descargar PDF"}
                            </Button>
                          </div>
                        </div>
                      </div>
                      
                      {/* Page indicators */}
                      <div className="flex justify-center gap-2">
                        {[1, 2, 3, 4, 5].map((page) => (
                          <div
                            key={page}
                            className={`w-2 h-2 rounded-full ${
                              page === 1 ? 'bg-primary' : 'bg-muted-foreground/30'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Interactive Showcase Section - Only for Project 4 (Kimün) */}
            {projectId === "4" && (
              <KimunShowcaseSection />
            )}

            {/* Interactive Analytics Dashboard Showcase - Only for Project 4 (Kimün) */}
            {projectId === "4" && (
              <KimunDashboardShowcase />
            )}

            {/* Interactive Showcase Section - Only for Project 6 (LinkedIn Recruiter Finder) */}
            {projectId === "6" && (
              <LinkedInRecruiterShowcase />
            )}

          </motion.div>
        </div>
      </section>

      {/* Previous / Next Project Navigation Bar */}
      <section className="py-12 px-4 border-t border-border/40 bg-card/40 backdrop-blur-sm">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
              {locale === "en" ? "Explore More Projects" : "Explorar Más Proyectos"}
            </span>
            <Button variant="ghost" size="sm" onClick={() => router.push('/#projects')} className="text-xs text-muted-foreground hover:text-foreground">
              {locale === "en" ? "View all projects" : "Ver todos los proyectos"}
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Previous Project Card */}
            {prevProject && (
              <a
                href={`/projects/${prevProject.id}`}
                className="group relative flex items-center gap-4 p-4 rounded-xl border border-border/60 bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-20 h-16 rounded-lg overflow-hidden relative shrink-0 bg-muted border border-border/40">
                  <ProjectImage
                    src={prevProject.image}
                    alt={prevProject.title}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium mb-1">
                    <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                    <span>{locale === "en" ? "Previous Project" : "Proyecto Anterior"}</span>
                  </div>
                  <h4 className="font-bold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                    {prevProject.title}
                  </h4>
                  <p className="text-[11px] text-muted-foreground/80 truncate mt-0.5">
                    {prevProject.category}
                  </p>
                </div>
              </a>
            )}

            {/* Next Project Card */}
            {nextProject && (
              <a
                href={`/projects/${nextProject.id}`}
                className="group relative flex items-center justify-between gap-4 p-4 rounded-xl border border-border/60 bg-card hover:border-primary/50 hover:shadow-lg transition-all duration-300 text-right md:flex-row-reverse"
              >
                <div className="w-20 h-16 rounded-lg overflow-hidden relative shrink-0 bg-muted border border-border/40">
                  <ProjectImage
                    src={nextProject.image}
                    alt={nextProject.title}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground font-medium mb-1">
                    <span>{locale === "en" ? "Next Project" : "Siguiente Proyecto"}</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h4 className="font-bold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                    {nextProject.title}
                  </h4>
                  <p className="text-[11px] text-muted-foreground/80 truncate mt-0.5">
                    {nextProject.category}
                  </p>
                </div>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground mb-4">
            {locale === "en"
              ? `© ${new Date().getFullYear()} Kimetz Loroño. Built with Next.js, TypeScript and Tailwind CSS.`
              : `© ${new Date().getFullYear()} Kimetz Loroño. Desarrollado con Next.js, TypeScript y Tailwind CSS.`}
          </p>
          <Button onClick={() => router.push('/')} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.projectDetail.backToPortfolio}
          </Button>
        </div>
      </footer>
    </div>
  );
}
