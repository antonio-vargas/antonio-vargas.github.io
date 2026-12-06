/**
 * Todo el contenido del sitio vive aquí. Edita este archivo para cambiar textos,
 * enlaces o proyectos sin tocar los componentes.
 */

/** Claves de logos disponibles (ver src/components/TechIcon.tsx). */
export type TechIconKey =
  | "vue"
  | "react"
  | "next"
  | "nuxt"
  | "typescript"
  | "javascript"
  | "webpack"
  | "vite"
  | "zustand"
  | "pinia"
  | "tailwind"
  | "vitest"
  | "jest"
  | "sonarqube"
  | "nestjs"
  | "rest"
  | "postgresql"
  | "typeorm"
  | "jwt"
  | "aws"
  | "azure"
  | "docker"
  | "git"
  | "gitlab"
  | "github"
  | "bitbucket"
  | "stripe"
  | "reactnative"
  | "gemini"
  | "redux"
  | "vuetify"
  | "firebase"
  | "chart"
  | "video"
  | "payments"
  | "bem"
  | "excel";

export interface Tech {
  name: string;
  icon: TechIconKey;
}

export type SocialKind = "linkedin" | "github" | "email";

export interface SocialLink {
  kind: SocialKind;
  label: string;
  href: string;
  /** Texto visible corto (p. ej. el usuario). */
  handle: string;
}

export interface Stat {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: Tech[];
}

export type HighlightIcon = "layers" | "wifiOff" | "gauge" | "radio" | "code" | "workflow" | "chart" | "sheet";

export interface FreelanceProject {
  id: string;
  name: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  highlights: { icon: HighlightIcon; text: string }[];
  stack: Tech[];
  mockup: "anka" | "iceberg";
}

export interface FeaturedJob {
  role: string;
  company: string;
  via?: string;
  period: string;
  summary: string;
  achievements: { metric: string; text: string }[];
  stack: Tech[];
}

export interface PastJob {
  role: string;
  company: string;
  period: string;
  description: string;
  stack: string[];
}

export interface NavItem {
  id: string;
  label: string;
}

export const site = {
  name: "Antonio Vargas Vergaray",
  shortName: "Antonio Vargas",
  initials: "AV",
  title: "Full Stack Engineer · Vue · React · TypeScript · NestJS",
  location: "Lima, Perú",
  // TODO: reemplaza por tu email público (se muestra en el sitio).
  email: "tu-email@ejemplo.com",
  description:
    "Software engineer con 9 años construyendo aplicaciones web escalables, desde micro-frontends fintech hasta plataformas SaaS B2B multi-tenant.",
  keywords: [
    "Antonio Vargas Vergaray",
    "Full Stack Engineer",
    "Frontend Senior",
    "Vue",
    "React",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Lima",
    "Perú",
  ],
} as const;

export const nav: NavItem[] = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "habilidades", label: "Habilidades" },
  { id: "proyectos", label: "Proyectos" },
  { id: "experiencia", label: "Experiencia" },
  { id: "contacto", label: "Contacto" },
];

export const socials: SocialLink[] = [
  {
    kind: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/antoniov92",
    handle: "in/antoniov92",
  },
  {
    kind: "github",
    label: "GitHub",
    href: "https://github.com/antonio-vargas",
    handle: "antonio-vargas",
  },
  {
    kind: "email",
    label: "Email",
    href: `mailto:${site.email}`,
    handle: site.email,
  },
];

export const hero = {
  greeting: "Hola, soy",
  stats: [
    { value: 9, suffix: "+", label: "años de experiencia" },
    { value: 80, suffix: " %+", label: "de cobertura de tests" },
    { value: 2, suffix: "", label: "SaaS en producción" },
  ] as Stat[],
  primaryCta: { label: "Ver proyectos", target: "proyectos" },
  secondaryCta: { label: "Contáctame", target: "contacto" },
};

export const about = {
  paragraphs: [
    "Llevo 9 años construyendo interfaces con Vue/Nuxt, React/Next.js y TypeScript, y en los últimos años he extendido mi trabajo al backend con NestJS, PostgreSQL y AWS.",
    "En Culqi (fintech) lideré el frontend del backoffice transaccional con micro-frontends y Module Federation; antes construí la plataforma educativa AprendeMás para Interbank. Hoy diseño y desarrollo soluciones full stack para el sector de maquinaria pesada.",
  ],
  education: {
    degree: "Ingeniería de Sistemas e Informática",
    school: "Universidad Nacional Mayor de San Marcos (UNMSM)",
  },
  facts: [
    { label: "Enfoque", value: "Arquitectura frontend, DX y calidad" },
    { label: "Sectores", value: "Fintech, SaaS B2B, educación, salud" },
    { label: "Modalidad", value: "Remoto · Freelance" },
  ],
};

export const skills: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend y arquitectura",
    description: "Interfaces escalables, micro-frontends y estado predecible.",
    items: [
      { name: "Vue 3 (Composition API)", icon: "vue" },
      { name: "React 18/19", icon: "react" },
      { name: "Next.js", icon: "next" },
      { name: "Nuxt.js", icon: "nuxt" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript (ES6+)", icon: "javascript" },
      { name: "Module Federation", icon: "webpack" },
      { name: "Vite", icon: "vite" },
      { name: "Zustand", icon: "zustand" },
      { name: "Pinia", icon: "pinia" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    id: "testing",
    title: "Testing y calidad",
    description: "Cobertura alta en flujos críticos y análisis estático.",
    items: [
      { name: "Vitest", icon: "vitest" },
      { name: "Jest", icon: "jest" },
      { name: "Vue Test Utils", icon: "vue" },
      { name: "SonarQube", icon: "sonarqube" },
    ],
  },
  {
    id: "backend",
    title: "Backend y base de datos",
    description: "APIs tipadas de punta a punta y modelos relacionales.",
    items: [
      { name: "NestJS", icon: "nestjs" },
      { name: "APIs REST", icon: "rest" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "TypeORM", icon: "typeorm" },
      { name: "Autenticación JWT", icon: "jwt" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud, DevOps y herramientas",
    description: "Despliegues reproducibles y pipelines automatizados.",
    items: [
      { name: "AWS (S3, EC2)", icon: "aws" },
      { name: "Azure", icon: "azure" },
      { name: "Docker", icon: "docker" },
      { name: "Git", icon: "git" },
      { name: "GitLab CI/CD", icon: "gitlab" },
      { name: "Bitbucket", icon: "bitbucket" },
      { name: "Stripe API", icon: "stripe" },
    ],
  },
];

export const freelance: FreelanceProject[] = [
  {
    id: "anka",
    name: "Anka",
    role: "Desarrollador Fullstack",
    period: "ene. 2025 – actualidad",
    status: "Freelance · Activo",
    summary:
      "Plataforma SaaS B2B multi-tenant de Enterprise Asset Management (EAM) y alquiler de maquinaria pesada.",
    highlights: [
      { icon: "layers", text: "Arquitectura modular con aislamiento estricto por tenant." },
      {
        icon: "wifiOff",
        text: "App móvil offline-first para inspecciones previas al uso, con bloqueo automático de seguridad.",
      },
      { icon: "gauge", text: "Conciliación telemática de horómetros." },
      { icon: "radio", text: "Control de órdenes de trabajo en tiempo real mediante WebSockets." },
    ],
    stack: [
      { name: "React 19", icon: "react" },
      { name: "Next.js (App Router)", icon: "next" },
      { name: "React Native", icon: "reactnative" },
      { name: "NestJS", icon: "nestjs" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "AWS", icon: "aws" },
      { name: "GitHub", icon: "github" },
      { name: "Gemini", icon: "gemini" },
    ],
    mockup: "anka",
  },
  {
    id: "iceberg",
    name: "Iceberg",
    role: "Desarrollador Frontend",
    period: "ene. 2026 – actualidad",
    status: "Freelance · Activo",
    summary: "SaaS para evaluaciones psicométricas.",
    highlights: [
      { icon: "code", text: "Arquitectura frontend en Next.js de punta a punta." },
      {
        icon: "workflow",
        text: "Ciclo completo: registro de pacientes, ejecución de cuestionarios agrupados y analítica avanzada.",
      },
      { icon: "chart", text: "Módulos de reportes granulares." },
      { icon: "sheet", text: "Exportación automatizada de resultados consolidados a Excel." },
    ],
    stack: [
      { name: "React 19", icon: "react" },
      { name: "Next.js", icon: "next" },
    ],
    mockup: "iceberg",
  },
];

export const featuredJob: FeaturedJob = {
  role: "Desarrollador Senior Frontend",
  company: "Culqi",
  via: "CSTI",
  period: "nov. 2023 – jul. 2026",
  summary:
    "Lideré el frontend de los micro-frontends de Disputas, Fraudes y Transacciones del backoffice para comercios afiliados a Culqi. Desacoplé módulos críticos para acelerar los despliegues y dar autonomía a los equipos, y construí interfaces reactivas para ventas, reembolsos y conciliaciones en tiempo real.",
  achievements: [
    { metric: "Vue 3 + MF", text: "Arquitectura con Vue 3 + Vite y Module Federation." },
    {
      metric: "80 %+",
      text: "Cobertura de tests unitarios con Vitest en módulos transaccionales críticos (SonarQube).",
    },
    {
      metric: "FCP ↓",
      text: "Mejora del First Contentful Paint en reportes masivos con flujos asíncronos y filtros reactivos.",
    },
    { metric: "CI/CD", text: "Estandarización de CI/CD con GitLab CI y GitHub entre micro-frontends." },
  ],
  stack: [
    { name: "Vue 3", icon: "vue" },
    { name: "Vite", icon: "vite" },
    { name: "Vitest", icon: "vitest" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Tailwind", icon: "tailwind" },
    { name: "Module Federation", icon: "webpack" },
    { name: "GitHub", icon: "github" },
    { name: "GitLab", icon: "gitlab" },
  ],
};

export const pastJobs: PastJob[] = [
  {
    role: "Desarrollador Frontend",
    company: "Make",
    period: "mar. 2022 – oct. 2023",
    description: "E-commerce España–EE. UU. con Stripe y la plataforma educativa AprendeMás de Interbank.",
    stack: ["React", "Redux", "Nuxt", "Stripe", "Tailwind", "Azure"],
  },
  {
    role: "Analista Frontend",
    company: "Fiscalía de la Nación",
    period: "mar. 2021 – dic. 2021",
    description: "Interfaces para el Nuevo Código Procesal Penal.",
    stack: ["Vue 3", "Vuetify", "Tailwind"],
  },
  {
    role: "Desarrollador Frontend",
    company: "Virtualmed",
    period: "oct. 2020 – mar. 2021",
    description: "Plataforma de telemedicina con videollamadas y chat en vivo.",
    stack: ["Vue 2", "Amazon Chime", "Firebase", "Niubiz"],
  },
  {
    role: "Desarrollador Frontend",
    company: "Aito",
    period: "nov. 2018 – sep. 2020",
    description: "Plataforma de gestión y evaluación de empleados.",
    stack: ["Vue 2", "Highcharts", "BEM"],
  },
];

export const contact = {
  title: "Hablemos",
  intro:
    "¿Tienes un producto que escalar, un frontend que ordenar o una idea por construir? Escríbeme y te respondo en menos de 48 horas.",
  availability: "Disponible para proyectos freelance y roles remotos.",
};
