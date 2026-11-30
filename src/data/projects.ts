/**
 * Fuente única de verdad para los datos de todos los proyectos del portfolio.
 * Importar este archivo en page.tsx (lista) y projects/[id]/page.tsx (detalle)
 * para evitar duplicación y garantizar sincronización automática.
 */

// ─── Tipos ────────────────────────────────────────────────────────────────────

export interface ProjectSummary {
  id: number;
  title: string;
  description: string;
  image: string;
  /** Imagen panorámica 16:9 para la vista detallada (opcional, usa `image` si no se define) */
  imageWide?: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  /** Badge de estado o despliegue personalizado (ej: 'En Producción · Intranet CFT') */
  statusBadge?: string;
  /** Indica si el proyecto es institucional/confidencial y no tiene repositorio público */
  isConfidential?: boolean;
  /** Nota explicativa de confidencialidad o uso institucional */
  confidentialNotice?: string;
}

export interface ProjectDetail extends ProjectSummary {
  longDescription: string;
  startDate: string;
  endDate: string;
  client: string;
  category: string;
  features?: string[];
  challenges?: string[];
  outcomes?: string[];
  /** Indica si este proyecto tiene sección de renovación/before-after */
  hasRenovation?: boolean;
  /** Alineación vertical de la imagen en el banner de detalle (ej: 'object-top', 'object-center') */
  bannerPosition?: string;
}

// ─── Datos ────────────────────────────────────────────────────────────────────

export const projectsEs: ProjectDetail[] = [
  {
    id: 1,
    title: "Dashboards interactivos en PowerBI",
    description:
      'Durante mi tiempo en la Diputación Foral de Bizkaia, desarrollé dashboards interactivos utilizando PowerBI gracias a los datos abiertos de Open Data Bizkaia. Estos paneles permitieron visualizar la información de manera más clara e intuitiva para la web "Gardentasuna", facilitando la comprensión de los datos.',
    longDescription: `
      Durante mi experiencia profesional en la Diputación Foral de Bizkaia, tuve la oportunidad de desarrollar dashboards interactivos especializados utilizando Power BI como herramienta principal. Este proyecto aprovechó los datos abiertos proporcionados por Open Data Bizkaia para crear visualizaciones significativas y accesibles.

      Los dashboards desarrollados fueron implementados específicamente para la plataforma web "Gardentasuna", transformando datos complejos en información visual comprensible para diferentes tipos de usuarios. La solución permitió una navegación intuitiva a través de múltiples capas de datos, facilitando la comprensión de tendencias y patrones importantes.

      El proyecto incluyó la limpieza y procesamiento de datos, el diseño de interfaces visuales efectivas, y la implementación de filtros interactivos que permiten a los usuarios personalizar su experiencia de análisis. Los resultados finales mejoraron significativamente la forma en que los ciudadanos y administradores pueden acceder y entender la información pública.
    `,
    image: "/images/Graficas.jpg",
    technologies: ["PowerBI", "Design Systems", "Data Visualization"],
    githubUrl: "",
    demoUrl: "",
    featured: false,
    startDate: "Febrero 2025",
    endDate: "Mayo 2025",
    client: "Diputación Foral de Bizkaia",
    category: "Análisis de Datos",
    features: [
      "Dashboards interactivos con múltiples filtros",
      "Visualización de datos abiertos de Bizkaia",
      "Integración con plataforma web Gardentasuna",
      "Diseño centrado en el usuario",
      "Actualización automática de datos",
      "Navegación intuitiva y accesible",
      "Design System unificado para todos los dashboards",
      "Transformación visual antes y después",
    ],
    challenges: [
      "Procesamiento y limpieza de datos abiertos complejos",
      "Diseño de visualizaciones comprensibles para usuarios no técnicos",
      "Integración con sistemas existentes de la administración",
      "Mantenimiento de la privacidad y seguridad de los datos",
      "Estandarización de diseño across múltiples dashboards",
      "Implementación de Design System consistente",
    ],
    outcomes: [
      "Mejora significativa en la accesibilidad de datos públicos",
      "Facilitación del análisis de información para ciudadanos",
      "Herramienta útil para toma de decisiones administrativas",
      "Ejemplo exitoso de uso de datos abiertos",
      "Implementación exitosa de Design System unificado",
      "Mejora del 40% en usabilidad y consistencia visual",
    ],
    hasRenovation: true,
  },
  {
    id: 2,
    title: "Chatbot administrativo",
    description:
      "Desarrollé un chatbot administrativo capaz de analizar las consultas de los usuarios y determinar si se refieren a un ayuntamiento, un departamento o un trámite administrativo. El proyecto está implementado en Python, usando librerías como pandas, faiss, rapidfuzz y transformers, con una interfaz interactiva en Gradio. Incluye un instalador que prepara el entorno y descarga los modelos necesarios para ejecutarlo localmente.",
    longDescription: `
      Este proyecto consiste en el desarrollo de un chatbot administrativo avanzado diseñado para analizar y clasificar automáticamente las consultas de los usuarios en el contexto de la Diputación Foral de Bizkaia. El sistema utiliza procesamiento de lenguaje natural e inteligencia artificial para determinar si las preguntas se refieren a ayuntamientos específicos, departamentos administrativos, o trámites particulares.

      La implementación técnica se basa en Python y combina múltiples librerías especializadas para proporcionar respuestas precisas y contextuales. El chatbot está diseñado para mejorar la eficiencia en la atención ciudadana, ofreciendo respuestas inmediatas y clasificando correctamente las consultas para su derivación adecuada.

      Una de las características más destacadas del proyecto es su capacidad para procesar el lenguaje administrativo específico de la Diputación, proporcionando una herramienta útil tanto para los ciudadanos como para el personal administrativo.
    `,
    image: "/images/Chatbot.jpg",
    technologies: ["Python", "Pandas", "Faiss", "Rapidfuzz", "Transformers", "Gradio"],
    githubUrl: "https://github.com/KimetzL/ChatbotDFB",
    demoUrl: "",
    featured: false,
    startDate: "Mayo 2025",
    endDate: "Junio 2025",
    client: "Diputación Foral de Bizkaia",
    category: "Inteligencia Artificial",
  },
  {
    id: 3,
    title: "Informe de Ciberseguridad: Proyecto Bootcamp",
    description:
      "Como parte del Bootcamp de Ciberseguridad de The Bridge, participé en un proyecto colaborativo de dos semanas para la startup Deiviator. Mi labor incluyó auditorías de seguridad (OSINT, Pentesting y análisis de vulnerabilidades), implementación de un entorno self-hosted con Ubuntu, VPN, Suricata, Firewall UFW y Docker, y automatización de auditorías mediante GitHub Actions integrando Semgrep, ESLint, Gitleaks y SBOMs.",
    longDescription: `
      Como parte del Bootcamp de Ciberseguridad de The Bridge, participé en un proyecto colaborativo de dos semanas para la startup Deiviator. Mi labor incluyó auditorías de seguridad (OSINT, pentesting y análisis de vulnerabilidades), además de la implementación de un entorno self-hosted híbrido que combinaba infraestructura local y nube.

      En la parte on-premise, desplegamos un servidor Linux cifrado con UFW como firewall, VPN para el acceso seguro y múltiples servicios aislados mediante Docker. La parte en la nube estaba conectada a este entorno para permitir, mediante GitHub Actions, la ejecución automática de auditorías sobre los repositorios de las verticales de Full Stack y Data Science.

      El sistema realizaba análisis automatizados de código con herramientas como ESLint (calidad y estilo), Semgrep (seguridad y vulnerabilidades) y Gitleaks (detección de secretos como tokens o API keys). Además, se generaban SBOMs (Software Bill of Materials) para mantener la trazabilidad de dependencias, que eran analizados con Dependency-Track para detectar vulnerabilidades conocidas.

      Todos los resultados se almacenaban en formato JSON, enviados mediante Loki y visualizados en Grafana, dentro de un panel central de seguridad que también integraba métricas de red provenientes de Suricata. Este ecosistema proporcionaba una monitorización continua, trazabilidad completa y una visión global del estado de seguridad de los proyectos.

      📄 Se adjunta un informe en PDF con la documentación técnica completa, configuraciones, resultados y recomendaciones de mitigación desarrolladas durante el proyecto.
    `,
    image: "/images/Ciberseguridad.jpg",
    technologies: ["OSINT", "Pentesting", "Ubuntu", "VPN", "Suricata", "Docker", "GitHub Actions"],
    githubUrl: "",
    demoUrl: "",
    featured: false,
    startDate: "Septiembre 2025",
    endDate: "Octubre 2025",
    client: "The Bridge Bootcamp / Deiviator",
    category: "Ciberseguridad",
    features: [
      "Auditorías de seguridad completas",
      "Análisis OSINT para recopilación de inteligencia",
      "Pruebas de pentesting ético",
      "Implementación de entorno seguro self-hosted",
      "Automatización de auditorías con GitHub Actions",
      "Integración de múltiples herramientas de seguridad",
    ],
    challenges: [
      "Coordinación de auditorías en equipo multidisciplinar",
      "Configuración de infraestructura segura en tiempo limitado",
      "Integración de múltiples herramientas de seguridad",
      "Documentación completa de hallazgos y recomendaciones",
    ],
    outcomes: [
      "Identificación exitosa de vulnerabilidades críticas",
      "Implementación de entorno seguro funcional",
      "Automatización efectiva de procesos de auditoría",
      "Experiencia práctica integral en ciberseguridad",
    ],
  },
  {
    id: 4,
    title: "Kimün: Gestión de Vinculación con el Medio e Innovación",
    description:
      "Plataforma integral desarrollada en Laravel y PostgreSQL para la formulación, auditoría, trazabilidad y evaluación de impacto de iniciativas y propuestas de Vinculación con el Medio e Innovación en el CFT San Agustín.",
    longDescription: `
      Kimün es una plataforma institucional desarrollada para el Centro de Formación Técnica San Agustín, orientada a centralizar y dinamizar la gestión de iniciativas y propuestas de Vinculación con el Medio e Innovación.

      Integrada directamente en la intranet institucional del CFT San Agustín para facilitar el acceso unificado y sin fricción de docentes, directivos y personal administrativo, el sistema implementa un ciclo de vida colaborativo completo: los colaboradores formulan propuestas a través de un formulario wizard interactivo estructurado en 6 etapas:

      • Paso 1: Datos Generales
      • Paso 2: Datos Adicionales
      • Paso 3: ODS
      • Paso 4: Participantes, Asistentes y Productos
      • Paso 5: Recursos
      • Paso 6: Evidencias

      Posteriormente, los supervisores y administradores revisan, solicitan ajustes mediante observaciones («Falta información») o aprueban formalmente las propuestas para convertirlas en iniciativas institucionales activas.

      En el apartado técnico, la arquitectura se diseñó bajo altos estándares de rendimiento y ciberseguridad: implementación de un sistema RBAC con caché interna en memoria para optimizar las consultas y reducir drásticamente la carga sobre la base de datos, protección contra Mass Assignment mediante Form Requests tipados, saneamiento de credenciales en logs de auditoría y cabeceras HTTP de seguridad reforzadas (CSP, anti-clickjacking). Además, cuenta con un dashboard analítico con exportación de reportes en Excel/PDF y tours guiados paso a paso mediante Shepherd.js.
    `,
    image: "/images/kimun/portada-mockup-3d.png",
    bannerPosition: "object-top",
    technologies: [
      "PHP",
      "Laravel",
      "PostgreSQL",
      "Docker",
      "JavaScript",
      "RBAC",
      "Data Analytics",
    ],
    githubUrl: "",
    demoUrl: "https://www.youtube.com/watch?v=p0ptiThtMYI",
    featured: true,
    statusBadge: "En Producción · Intranet CFT",
    confidentialNotice: "Desplegado en la intranet privada del CFT San Agustín con usuarios activos y datos institucionales.",
    startDate: "Febrero 2026",
    endDate: "Agosto 2026",
    client: "CFT San Agustín",
    category: "Desarrollo Web & Gestión Institucional",
    features: [
      "Integración directa en la intranet del CFT San Agustín para un acceso ágil y unificado de todo el personal",
      "Ciclo de vida completo: Formulación, revisión con observaciones y aprobación de iniciativas",
      "Wizard interactivo en 6 pasos oficiales (Datos Generales, Datos Adicionales, ODS, Participantes/Productos, Recursos y Evidencias)",
      "Control de acceso basado en roles (RBAC: Admin, Supervisor, Digitador, Colaborador)",
      "Centro de ayuda interactivo con tours guiados paso a paso (Shepherd.js)",
      "Dashboards analíticos de impacto con descarga de gráficas HD y exportación a Excel/PDF",
      "Entorno contenerizado con Docker Compose (PHP 8.3 FPM, Nginx y PostgreSQL 16)",
    ],
    challenges: [
      "Optimización de rendimiento y mitigación de consultas repetitivas a la base de datos mediante almacenamiento en caché en servicios",
      "Modelado de datos complejo con +21 modelos relacionales (geografía chilena, unidades ejecutoras, ODS y evidencias)",
      "Implementación de políticas estrictas de ciberseguridad (SecurityHeaders, logs saneados y validación MIME de archivos)",
      "Diseño de una experiencia de onboarding intuitiva para personal académico y administrativo no técnico",
      "Despliegue e integración segura dentro de la infraestructura y gobierno de datos de la intranet institucional",
    ],
    outcomes: [
      "Centralización del 100% de las iniciativas y propuestas de vinculación del CFT San Agustín",
      "Reducción drástica en los tiempos de revisión y aprobación administrativa",
      "Trazabilidad y auditoría total de cambios con registro de evidencias y exportaciones ejecutivas",
    ],
  },
  {
    id: 5,
    title: "Scraping & Analítica de Ofertas Laborales",
    description:
      "Plataforma automatizada de recolección de datos, enriquecimiento sintáctico mediante NLP/RegEx y deduplicación inteligente de vacantes laborales de la Región del Maule para el CFT San Agustín.",
    longDescription: `
      Ecosistema automatizado de recolección y analítica de datos orientado al monitoreo del mercado laboral en la Región del Maule, desarrollado para el área de Vinculación con el Medio del CFT San Agustín.

      La plataforma unifica vacantes diarias desde portales públicos y privados, estructura campos clave (sueldos, modalidad y jornada) y alimenta directamente la Pizarra Laboral de la intranet institucional.

      Durante la puesta en marcha se detectó que la asignación manual de cada oferta a su carrera correspondiente generaba errores y carga editorial, por lo que se diseñó como siguiente capa un clasificador automático basado en NLP/RAG apoyado en las mallas curriculares del CFT.
    `,
    image: "/images/scraping_hybrid.jpg",
    imageWide: "/images/scraping_hybrid.jpg",
    bannerPosition: "object-center",
    technologies: ["Python", "Data Science", "Web Scraping", "NLP / RegEx", "Data Analytics", "Automation"],
    githubUrl: "",
    demoUrl: "",
    featured: true,
    isConfidential: true,
    confidentialNotice: "Proyecto desarrollado para la institución CFT San Agustín. Repositorio y datos reservados para uso interno.",
    startDate: "Junio 2026",
    endDate: "Agosto 2026",
    client: "CFT San Agustín",
    category: "Data Science & Analytics",
    features: [
      "Recolección diaria automatizada desde portales públicos y privados",
      "Estructuración de sueldos, modalidades y jornadas desde texto libre",
      "Deduplicación inteligente y normalización territorial regional",
      "Integración directa con la Pizarra Laboral de la intranet institucional",
    ],
    challenges: [
      "Normalizar formatos heterogéneos y texto no estructurado entre portales",
      "Evitar vacantes duplicadas entre fuentes con distintos nombres de empresa",
      "Reducir errores de asignación manual entre ofertas y carreras del CFT",
    ],
    outcomes: [
      "Banco activo de +4.600 vacantes regionales disponibles en la Pizarra Laboral",
      "Flujo diario 100% automatizado bajo marco de scraping ético auditable",
      "Propuesta técnica de capa NLP/RAG para autoclasificación por carrera",
    ],
  },
  {
    id: 6,
    title: "LinkedIn Recruiter Finder",
    description:
      "Extensión de Chrome (Manifest V3) con Side Panel interactivo que automatiza la prospección de ofertas en LinkedIn: detecta recruiters asociados, extrae rangos salariales y recorre listados virtualizados con Auto-Pilot.",
    longDescription: `
      LinkedIn Recruiter Finder es una extensión de Chrome desarrollada bajo Manifest V3 en JavaScript puro (ES2022, sin dependencias externas ni bundlers), diseñada para transformar la prospección manual de ofertas en LinkedIn en un flujo estructurado y automatizado desde un Side Panel nativo.

      El núcleo técnico resuelve varios retos complejos de automatización en Single Page Applications (SPA) modernas: LinkedIn utiliza listas virtualizadas que solo montan entre 2 y 4 tarjetas en el DOM simultáneamente, por lo que el motor de Auto-Pilot combina scroll físico, eventos sintéticos wheel/scroll y observación mediante MutationObserver para descubrir y procesar cada oferta sin perder elementos.

      Además, implementa deduplicación estricta por Job ID (extracción de URN) para evitar falsos positivos entre vacantes con el mismo título, interceptación de navegación SPA en fase de captura para inspeccionar paneles sin recargar la página, normalización Unicode (NFKD) para extraer salarios formateados con caracteres matemáticos y paginación automática multicapa con exportación a CSV y respaldo/importación en JSON.
    `,
    image: "/images/linkedin-recruiter-finder/banner.png",
    imageWide: "/images/linkedin-recruiter-finder/banner.png",
    bannerPosition: "object-center",
    technologies: ["JavaScript", "Chrome Extensions MV3", "Chrome Storage API", "MutationObserver", "HTML5 / CSS3"],
    githubUrl: "https://github.com/KimetzL/linkedin-recruiter-finder",
    demoUrl: "https://www.youtube.com/watch?v=X6Z42HIilrM",
    featured: false,
    startDate: "Noviembre 2026",
    endDate: "Noviembre 2026",
    client: "Proyecto Personal · Open Source",
    category: "Extensión Chrome & Automatización Web",
    features: [
      "Side Panel nativo en Manifest V3 con estadísticas en tiempo real y buscador instantáneo",
      "Auto-Pilot inteligente con control de velocidad, límite configurable y paginación automática",
      "Detección de recruiters y equipos de selección con enlaces directos a perfil y mensajería",
      "Extracción dual de salarios (tarjeta + descripción) con normalización Unicode NFKD",
      "Modal de detalle completo con copia rápida de descripción y metadatos",
      "Exportación a CSV y respaldo/importación en JSON con deduplicación automática por Job ID",
    ],
    challenges: [
      "Manejo de listas virtualizadas donde LinkedIn solo mantiene 2-4 tarjetas activas en el DOM",
      "Deduplicación por URN/Job ID en lugar de título para no omitir vacantes homónimas",
      "Interceptación de navegación SPA en fase de captura evitando redirecciones fuera del buscador",
      "Normalización de caracteres matemáticos Unicode usados en rangos salariales",
      "Detección multicapa del botón de paginación ante cambios dinámicos de clases CSS",
    ],
    outcomes: [
      "Arquitectura modular en Vanilla JS (0 dependencias externas) lista para Chrome MV3",
      "Procesamiento continuo multipágina sin pérdida de estado ni recargas de pestaña",
      "Portabilidad total de datos mediante exportación CSV e importación/backup JSON sin duplicados",
    ],
  },
];

export const projectsEn: ProjectDetail[] = [
  {
    id: 1,
    title: "Interactive Power BI Dashboards",
    description:
      'During my time at the Provincial Council of Bizkaia (Diputación Foral de Bizkaia), I developed interactive dashboards using Power BI leveraging Open Data Bizkaia. These panels enabled clearer and more intuitive data display for the "Gardentasuna" transparency portal, improving public accessibility.',
    longDescription: `
      During my professional experience at the Provincial Council of Bizkaia, I had the opportunity to develop specialized interactive dashboards using Power BI as the core analytical platform. This project leveraged open datasets provided by Open Data Bizkaia to produce meaningful, accessible visual analytics.

      The developed dashboards were deployed specifically for the "Gardentasuna" web platform, transforming complex municipal datasets into digestible visual insights for diverse audiences. The architecture provided intuitive multi-layered drill-down navigation, highlighting trends, distributions, and municipal performance metrics.

      Key responsibilities covered end-to-end data cleaning and processing, visual interface and layout design, and the implementation of interactive cross-filters that empower users to customize their exploration. The deliverables significantly enhanced public transparency and data governance.
    `,
    image: "/images/Graficas.jpg",
    technologies: ["PowerBI", "Design Systems", "Data Visualization"],
    githubUrl: "",
    demoUrl: "",
    featured: false,
    startDate: "February 2025",
    endDate: "May 2025",
    client: "Diputación Foral de Bizkaia",
    category: "Data Analytics",
    features: [
      "Interactive dashboards with multi-layer filtering",
      "Open Data Bizkaia visualization",
      "Gardentasuna transparency portal integration",
      "User-centered UI/UX design",
      "Automated data refresh pipelines",
      "Intuitive and accessible navigation",
      "Unified Design System across all dashboards",
      "Before & after visual transformation",
    ],
    challenges: [
      "Cleaning and normalizing complex public datasets",
      "Designing accessible graphics for non-technical citizens",
      "Integrating with legacy public administration systems",
      "Maintaining rigorous data privacy and governance",
      "Standardizing visual aesthetics across multiple dashboards",
      "Deploying a cohesive Design System",
    ],
    outcomes: [
      "Substantial improvement in public data accessibility",
      "Streamlined data exploration for citizens and researchers",
      "Empowered decision-making for public administrators",
      "Successful showcase of open data utilization",
      "Successful deployment of a unified Design System",
      "40% improvement in visual consistency and usability metrics",
    ],
    hasRenovation: true,
  },
  {
    id: 2,
    title: "Administrative AI Chatbot",
    description:
      "Developed an administrative chatbot capable of analyzing citizen inquiries to determine whether they target a municipality, a department, or an administrative procedure. Built with Python using pandas, FAISS, RapidFuzz, and Transformers, with a Gradio UI and an automated local setup installer.",
    longDescription: `
      This project involved engineering an advanced administrative chatbot designed to automatically analyze, parse, and categorize citizen queries within the Provincial Council of Bizkaia. The engine leverages natural language processing and artificial intelligence to identify intent, distinguish between specific town halls, departmental divisions, or bureaucratic procedures.

      The technical stack is rooted in Python, coupling vector retrieval with semantic text processing to deliver accurate, contextual guidance. The chatbot streamlines citizen assistance by providing immediate 24/7 answers and routing complex requests to the appropriate civil division.

      A key highlight is its deep comprehension of administrative and regional terminology, proving to be an indispensable asset for both citizens and municipal staff.
    `,
    image: "/images/Chatbot.jpg",
    technologies: ["Python", "Pandas", "Faiss", "Rapidfuzz", "Transformers", "Gradio"],
    githubUrl: "https://github.com/KimetzL/ChatbotDFB",
    demoUrl: "",
    featured: false,
    startDate: "May 2025",
    endDate: "June 2025",
    client: "Diputación Foral de Bizkaia",
    category: "Artificial Intelligence",
    features: [
      "Contextual natural language classification",
      "Ultra-fast FAISS vector similarity search",
      "RapidFuzz fuzzy string matching with typo tolerance",
      "100% local, privacy-compliant offline execution",
      "Interactive Gradio user interface",
      "Automated setup and model downloader scripts",
    ],
    challenges: [
      "Domain adaptation for regional administrative terminology",
      "Fast vector search across bureaucratic catalog procedures",
      "Lightweight model deployment for commodity hardware",
    ],
    outcomes: [
      "Instant query resolution for frequent citizen procedures",
      "High accuracy in department classification and routing",
      "Fully offline operational readiness without cloud API costs",
    ],
  },
  {
    id: 3,
    title: "Cybersecurity & DevSecOps Audit: Bootcamp Project",
    description:
      "As part of The Bridge Cybersecurity Bootcamp, I contributed to a 2-week collaborative engagement for startup Deiviator. Responsibilities included security audits (OSINT, pentesting, vulnerability assessments), a self-hosted Ubuntu environment with VPN, Suricata, UFW, and Docker, and automated CI/CD audits via GitHub Actions (Semgrep, ESLint, Gitleaks, SBOMs).",
    longDescription: `
      As part of The Bridge Cybersecurity Bootcamp, I participated in an intensive two-week collaborative engagement for the startup Deiviator. My role encompassed comprehensive security assessments (OSINT, ethical pentesting, and vulnerability discovery) combined with the implementation of a secure hybrid self-hosted infrastructure.

      On-premise, we deployed an encrypted Linux server hardened with UFW firewall rules, secure VPN tunnels, and isolated microservices via Docker. The cloud pipeline hooked into this environment through GitHub Actions, triggering automated audits against the Full Stack and Data Science repositories.

      The system orchestrated automated static analysis using ESLint (code quality and syntax), Semgrep (AST-based vulnerability scanning), and Gitleaks (secrets, token, and API key detection). Automated Software Bills of Materials (SBOMs) were produced and analyzed via Dependency-Track to flag known CVEs across all third-party dependencies.

      All security telemetry was persisted in JSON format, streamed through Grafana Loki, and visualized in a centralized dashboard alongside network intrusion metrics captured by Suricata. This setup delivered continuous visibility, end-to-end traceability, and actionable threat intelligence.

      📄 A comprehensive PDF technical report containing system architectures, configurations, vulnerability findings, and remediation strategies is attached.
    `,
    image: "/images/Ciberseguridad.jpg",
    technologies: ["OSINT", "Pentesting", "Ubuntu", "VPN", "Suricata", "Docker", "GitHub Actions"],
    githubUrl: "",
    demoUrl: "",
    featured: false,
    startDate: "September 2025",
    endDate: "October 2025",
    client: "The Bridge Bootcamp / Deiviator",
    category: "Cybersecurity",
    features: [
      "Comprehensive end-to-end security audits",
      "OSINT intelligence gathering",
      "Ethical penetration testing",
      "Hardened self-hosted infrastructure deployment",
      "Automated CI/CD security gating via GitHub Actions",
      "Multi-tool security integration (Semgrep, Gitleaks, Suricata)",
    ],
    challenges: [
      "Multidisciplinary team coordination under tight deadlines",
      "Hardening hybrid infrastructure in a constrained timeline",
      "Orchestrating diverse security and telemetry tools",
      "Documenting technical findings and actionable mitigation plans",
    ],
    outcomes: [
      "Identification and remediation of critical security flaws",
      "Operational, resilient self-hosted security environment",
      "Automated prevention of secrets leakage in code repositories",
      "Comprehensive hands-on experience across SecOps and DevSecOps",
    ],
  },
  // Project 4 (Kimün) - English version
  {
    id: 4,
    title: "Kimün: Community Engagement & Innovation Management",
    description:
      "Comprehensive platform built with Laravel and PostgreSQL for formulating, auditing, tracking, and assessing the impact of Community Engagement and Innovation initiatives at CFT San Agustín.",
    longDescription: `
      Kimün is an institutional platform developed for CFT San Agustín (Technical Training Centre), designed to centralise and streamline the management of Community Engagement (VcM) and Innovation initiatives.

      Integrated directly into the CFT San Agustín institutional intranet, it provides unified, frictionless access for faculty, management, and administrative staff. The system implements a complete collaborative lifecycle: contributors formulate proposals through an interactive 6-step wizard:

      • Step 1: General Information
      • Step 2: Additional Data & Geographic Cascade
      • Step 3: SDGs (UN 2030 Agenda)
      • Step 4: Participants, Attendees & Deliverables
      • Step 5: Resources & Budget
      • Step 6: Evidence & Final Submission

      Supervisors and administrators then review proposals, request targeted corrections via observations ("Missing information"), or formally approve them — converting proposals into active institutional initiatives.

      On the technical side, the architecture was engineered to the highest standards of performance and cybersecurity: an RBAC system with in-memory service caching to dramatically reduce database load; Mass Assignment protection via typed Form Requests; sanitised credentials in audit logs; and hardened HTTP security headers (CSP, anti-clickjacking). The platform also features an analytics dashboard with HD chart exports and Excel/PDF reporting, plus step-by-step guided tours powered by Shepherd.js.
    `,
    image: "/images/kimun/portada-mockup-3d.png",
    bannerPosition: "object-top",
    technologies: [
      "PHP",
      "Laravel",
      "PostgreSQL",
      "Docker",
      "JavaScript",
      "RBAC",
      "Data Analytics",
    ],
    githubUrl: "",
    demoUrl: "https://www.youtube.com/watch?v=p0ptiThtMYI",
    featured: true,
    statusBadge: "In Production · Institutional Intranet",
    confidentialNotice: "Deployed on the private intranet of CFT San Agustín with active institutional users and sensitive records.",
    startDate: "February 2026",
    endDate: "August 2026",
    client: "CFT San Agustín",
    category: "Web Development & Institutional Systems",
    features: [
      "Direct integration into the CFT San Agustín intranet for unified, seamless access across all staff",
      "Full proposal lifecycle: formulation, supervisor review with observations, and formal approval",
      "Interactive 6-step official wizard (General Info, Additional Data, SDGs, Participants/Deliverables, Resources, Evidence)",
      "Role-based access control (RBAC: Admin, Supervisor, Data Entry, Contributor)",
      "Interactive help centre with step-by-step guided onboarding tours (Shepherd.js)",
      "Impact analytics dashboards with HD chart downloads and Excel/PDF export",
      "Containerised environment with Docker Compose (PHP 8.3 FPM, Nginx and PostgreSQL 16)",
    ],
    challenges: [
      "Performance optimisation and elimination of N+1 queries via in-memory service-layer caching",
      "Complex data modelling across 21+ relational models (Chilean geography, executing units, SDGs and evidence)",
      "Implementation of strict cybersecurity policies (SecurityHeaders, sanitised audit logs, MIME file validation)",
      "Designing an intuitive onboarding experience for non-technical academic and administrative staff",
      "Secure deployment and integration within the institutional intranet infrastructure and data governance framework",
    ],
    outcomes: [
      "100% centralisation of all Community Engagement and Innovation initiatives across CFT San Agustín",
      "Dramatic reduction in administrative review and approval turnaround times",
      "Full audit trail and traceability with evidence management and executive-ready exports",
    ],
  },
  {
    id: 5,
    title: "Job Market Scraping & Analytics Platform",
    description:
      "Automated data harvesting platform with NLP/RegEx syntactic enrichment and intelligent in-memory deduplication of regional job vacancies for CFT San Agustín.",
    longDescription: `
      Automated data harvesting and analytics ecosystem built to monitor the Maule Region labor market for the Community Engagement (VcM) division of CFT San Agustín.

      The platform unifies daily job postings from public and private portals, structures key attributes (salary, work arrangement, schedule), and feeds directly into the institutional intranet's Pizarra Laboral.

      During rollout, manual assignment of vacancies to academic programmes proved error-prone and time-consuming, leading to the proposal of an NLP/RAG auto-classification layer grounded in CFT San Agustín's curricula.
    `,
    image: "/images/scraping_hybrid.jpg",
    imageWide: "/images/scraping_hybrid.jpg",
    bannerPosition: "object-center",
    technologies: ["Python", "Data Science", "Web Scraping", "NLP / RegEx", "Data Analytics", "Automation"],
    githubUrl: "",
    demoUrl: "",
    featured: true,
    isConfidential: true,
    confidentialNotice: "Project developed for CFT San Agustín. Repository and datasets reserved for internal institutional use.",
    startDate: "June 2026",
    endDate: "August 2026",
    client: "CFT San Agustín",
    category: "Data Science & Analytics",
    features: [
      "Automated daily harvesting from public and private job portals",
      "Structured extraction of salaries, work modes, and shifts from raw text",
      "Intelligent cross-source deduplication and regional territorial filtering",
      "Direct integration with the institutional intranet's Pizarra Laboral",
    ],
    challenges: [
      "Normalizing heterogeneous schemas and unstructured text across portals",
      "Eliminating duplicate postings with varying employer naming conventions",
      "Reducing manual mismatch errors when tagging offers to CFT programmes",
    ],
    outcomes: [
      "Active repository of 4,600+ regional vacancies feeding Pizarra Laboral",
      "100% automated daily pipeline under an auditable ethical scraping policy",
      "Technical proposal for an NLP/RAG programme auto-classification layer",
    ],
  },
  {
    id: 6,
    title: "LinkedIn Recruiter Finder",
    description:
      "Chrome Extension (Manifest V3) with an interactive Side Panel that automates LinkedIn job prospecting: detects hiring recruiters, extracts salary ranges, and traverses virtualized lists via Auto-Pilot.",
    longDescription: `
      LinkedIn Recruiter Finder is a Chrome Extension built on Manifest V3 using pure Vanilla JavaScript (ES2022, zero external dependencies or bundlers), engineered to turn manual LinkedIn job prospecting into a structured, automated workflow inside a native Side Panel.

      Its core engineering tackles several tricky challenges in modern Single Page Applications (SPAs): LinkedIn renders job results inside virtualized lists that only keep 2–4 cards mounted in the DOM at once. The Auto-Pilot engine coordinates physical scrolling, synthetic wheel/scroll events, and a MutationObserver to discover and inspect every listing reliably.

      It also implements strict Job ID deduplication (via URN extraction) so postings with identical titles are never skipped, capture-phase SPA navigation interception to inspect job panes without leaving search results, Unicode NFKD normalization for salaries styled with mathematical bold characters, and multi-layer pagination detection alongside CSV export and deduplicated JSON backup/import.
    `,
    image: "/images/linkedin-recruiter-finder/banner.png",
    imageWide: "/images/linkedin-recruiter-finder/banner.png",
    bannerPosition: "object-center",
    technologies: ["JavaScript", "Chrome Extensions MV3", "Chrome Storage API", "MutationObserver", "HTML5 / CSS3"],
    githubUrl: "https://github.com/KimetzL/linkedin-recruiter-finder",
    demoUrl: "https://www.youtube.com/watch?v=X6Z42HIilrM",
    featured: false,
    startDate: "November 2026",
    endDate: "November 2026",
    client: "Personal Project · Open Source",
    category: "Chrome Extension & Browser Automation",
    features: [
      "Native Manifest V3 Side Panel with live stats and instant filtering",
      "Smart Auto-Pilot with configurable pacing, max-job cap, and automatic pagination",
      "Recruiter and hiring-team detection with direct profile and messaging links",
      "Dual-source salary extraction (card + description) with Unicode NFKD normalization",
      "Full job detail modal with one-click description copy",
      "CSV export and JSON backup/import with automatic Job ID deduplication",
    ],
    challenges: [
      "Handling virtualized lists where LinkedIn only mounts 2–4 cards in the DOM at a time",
      "URN/Job ID deduplication instead of title matching to prevent false skips",
      "Capture-phase SPA navigation interception to inspect panes without full-page redirects",
      "Normalizing mathematical Unicode characters embedded in salary strings",
      "Multi-layer pagination button detection resilient to obfuscated CSS class changes",
    ],
    outcomes: [
      "Modular Vanilla JS architecture (zero dependencies) compliant with Chrome MV3",
      "Continuous multi-page prospecting without state loss or tab reloads",
      "Full data portability via CSV export and deduplicated JSON backup/import",
    ],
  },
];

// Compatibilidad hacia atrás
export const projects: ProjectDetail[] = projectsEs;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Devuelve la lista de proyectos según el idioma seleccionado. */
export function getProjects(locale: "es" | "en" = "es"): ProjectDetail[] {
  return locale === "en" ? projectsEn : projectsEs;
}

/** Devuelve el proyecto por su ID e idioma, o undefined si no existe. */
export function getProjectById(id: number, locale: "es" | "en" = "es"): ProjectDetail | undefined {
  return getProjects(locale).find((p) => p.id === id);
}

/** Devuelve únicamente los proyectos destacados según el idioma. */
export function getFeaturedProjects(locale: "es" | "en" = "es"): ProjectDetail[] {
  return getProjects(locale).filter((p) => p.featured);
}

/** Devuelve únicamente los proyectos no destacados según el idioma. */
export function getOtherProjects(locale: "es" | "en" = "es"): ProjectDetail[] {
  return getProjects(locale).filter((p) => !p.featured);
}
