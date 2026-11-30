# 🚀 Kimetz Loroño — Portfolio Profesional

Portfolio personal y profesional desarrollado con **Next.js 15 (App Router + SSG)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** y **shadcn/ui**.

Focalizado en **Data Science**, **Data Analytics**, **IA**, **Automatización** e **Infraestructura IT & Sistemas**.

---

## 🌟 Características Destacadas

### 🎨 Frontend & UX de Alto Rendimiento
- **Soporte Bilingüe (`ES | EN`)**: Cambio de idioma instantáneo sin saltos de diseño mediante `LanguageContext`.
- **Páginas Estáticas (SSG)**: Todas las rutas de proyectos (`/projects/[id]`) se pre-renderizan estáticamente con `generateStaticParams` para carga instantánea desde CDN.
- **Imágenes Optimizadas (`next/image`)**: Conversión automática a WebP/AVIF, *lazy loading* y *Skeleton Loaders* animados (Zero CLS).
- **Modo Noche / Claro**: Selector de tema persistente con `next-themes`.
- **Demostradores Interactivos**: Explorador en tiempo real del dataset de vacantes (+4.600 ofertas), dashboards interactivos de Kimün y Power BI en vivo, y simulador de LinkedIn Recruiter Finder.
- **Sección de Recomendaciones**: Avales verificables de instituciones y empresas colaboradoras.

### 🛡️ Seguridad Avanzada & Backend
- **Sanitización Anti-XSS**: Escape HTML riguroso en envíos de mensajes vía Resend.
- **Rate Limiting por IP (`src/lib/rate-limit.ts`)**: Protección contra spam en el formulario de contacto (máx. 3 envíos por IP / 10 min, HTTP 429).
- **Trampa Honeypot Anti-Bot**: Campo oculto validado en servidor para bloquear bots automatizados.
- **Cabeceras de Seguridad HTTP**: HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy y Content-Security-Policy (CSP) estricta configuradas en `next.config.ts`.

### 📊 Analítica Web & SEO
- **Vercel Analytics Integrado**: Medición en tiempo real sin cookies ni banners intrusivos.
- **Open Graph Dinámico & Sitemap**: Tarjeta social generada dinámicamente en `src/app/opengraph-image.tsx` y `sitemap.xml` automatizado en `src/app/sitemap.ts`.

---

## 📁 Estructura del Proyecto

```text
Portfolio/
├── public/
│   ├── images/                     # Activos visuales de proyectos y galerías
│   │   ├── kimun/                  # Mockups y pasos del wizard de Kimün
│   │   ├── linkedin-recruiter-finder/
│   │   ├── pizarra-laboral/
│   │   ├── Chatbot.jpg
│   │   ├── Ciberseguridad.jpg
│   │   ├── Graficas.jpg
│   │   └── scraping_hybrid.jpg
│   ├── documents/                  # Informes técnicos y cartas de recomendación (PDF)
│   └── hero-bg.jpg                 # Fondo de cabecera principal
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/            # API de contacto con Zod, XSS, Honeypot y Rate Limit
│   │   │   └── health/             # Healthcheck endpoint
│   │   ├── projects/[id]/          # Páginas estáticas (SSG) con generateStaticParams
│   │   ├── opengraph-image.tsx     # Generador dinámico de tarjeta Open Graph
│   │   ├── sitemap.ts              # Generación automática de sitemap.xml
│   │   ├── globals.css             # Variables CSS del sistema de diseño
│   │   ├── layout.tsx              # Layout raíz con Analytics, Theme y LanguageProvider
│   │   └── page.tsx                # Página principal del portfolio
│   ├── components/
│   │   ├── project-detail-client.tsx
│   │   ├── kimun-showcase.tsx
│   │   ├── kimun-dashboard-showcase.tsx
│   │   ├── job-engine-showcase.tsx
│   │   ├── linkedin-recruiter-showcase.tsx
│   │   ├── chatbot-showcase.tsx
│   │   ├── powerbi-dashboards-showcase.tsx
│   │   ├── projects-carousel.tsx   # Carrusel con autoplay y barra de progreso
│   │   ├── project-image.tsx       # Next.js Image + Skeleton Loader
│   │   ├── contact-form.tsx        # Formulario con validación y Honeypot
│   │   ├── navigation.tsx          # Barra de navegación fija, selector ES/EN y tema
│   │   ├── scroll-to-top.tsx       # Botón flotante para volver arriba
│   │   └── ui/                     # Componentes base de shadcn/ui
│   ├── context/
│   │   └── language-context.tsx    # Contexto global de idioma (ES / EN)
│   ├── data/
│   │   └── projects.ts             # Fuente única de verdad (ES / EN) para proyectos
│   ├── i18n/
│   │   └── translations.ts         # Diccionario completo de traducciones
│   └── lib/
│       ├── rate-limit.ts           # Rate Limiting por IP (Sliding Window)
│       └── utils.ts                # Helper cn para clases de Tailwind
├── ROADMAP.md                      # Hoja de ruta estratégica
├── PENDIENTES.md                   # Tareas futuras y recordatorios
└── next.config.ts                  # Configuración de Next.js y cabeceras de seguridad
```

---

## 💼 Proyectos Incluidos

1. **Dashboards Interactivos en PowerBI (Diputación Foral de Bizkaia)**
   - *Data Analytics*: Paneles interactivos sobre Open Data Bizkaia para el portal "Gardentasuna", con Design System unificado e informe técnico.
2. **Chatbot Administrativo (Diputación Foral de Bizkaia)**
   - *IA & NLP*: Clasificación inteligente de consultas ciudadanas mediante Python, Pandas, Faiss, Rapidfuzz, Transformers y Gradio.
3. **Informe de Ciberseguridad (The Bridge Bootcamp / Deiviator)**
   - *Ciberseguridad & DevSecOps*: Auditorías OSINT, Pentesting, entorno self-hosted (Ubuntu, UFW, VPN, Suricata, Docker) y CI/CD con GitHub Actions (Semgrep, Gitleaks, SBOMs).
4. **Kimün: Gestión de Vinculación con el Medio e Innovación (CFT San Agustín)**
   - *Desarrollo Web & Gestión Institucional*: Plataforma integral en Laravel, PostgreSQL y Docker para formulación wizard (6 fases), trazabilidad ODS, RBAC y dashboard analítico.
5. **Scraping & Analítica de Ofertas Laborales (CFT San Agustín)**
   - *Data Science & ETL*: Pipelines multicanal automatizados (+4.600 vacantes), enriquecimiento NLP/RegEx y deduplicación difusa en memoria.
6. **LinkedIn Recruiter Finder (Open Source)**
   - *Extensión Chrome (Manifest V3)*: Prospección automatizada con Side Panel nativo en Vanilla JS (ES2022), Auto-Pilot sobre listas virtualizadas, extracción salarial y exportación CSV/JSON.

---

## 🛠️ Tecnologías

- **Framework**: Next.js 15.5 (App Router + SSG)
- **Lenguaje**: TypeScript 5
- **Estilos**: Tailwind CSS v4, tw-animate-css
- **Animaciones**: Framer Motion
- **Componentes**: shadcn/ui & Radix UI
- **Validación**: Zod
- **Analítica**: Vercel Analytics

---

## 💻 Desarrollo Local

```powershell
# 1. Clonar el repositorio
git clone https://github.com/KimetzL/Portfolio.git
cd Portfolio

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev

# 4. Compilar para producción
npm run build
```

El servidor estará disponible en `http://localhost:3000`.

---

## 📝 Licencia y Autoría

© 2026 **Kimetz Loroño**. Desarrollado con Next.js, TypeScript y Tailwind CSS.
