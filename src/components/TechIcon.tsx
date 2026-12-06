import type { IconType } from "react-icons";
import {
  SiBem,
  SiBitbucket,
  SiDocker,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGitlab,
  SiGooglegemini,
  SiJavascript,
  SiJest,
  SiJsonwebtokens,
  SiNestjs,
  SiNextdotjs,
  SiNuxt,
  SiOpenapiinitiative,
  SiPinia,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiSonarqubeserver,
  SiStripe,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
  SiVite,
  SiVitest,
  SiVuedotjs,
  SiVuetify,
  SiWebpack,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { VscAzure } from "react-icons/vsc";
import { ChartColumn, CreditCard, Database, FileSpreadsheet, Video } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import type { TechIconKey } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type AnyIcon = IconType | ComponentType<SVGProps<SVGSVGElement>>;

/** Logo y color de marca (se usa como acento al pasar el cursor). */
const ICONS: Record<TechIconKey, { icon: AnyIcon; color: string }> = {
  vue: { icon: SiVuedotjs, color: "#42b883" },
  react: { icon: SiReact, color: "#58c4dc" },
  reactnative: { icon: SiReact, color: "#58c4dc" },
  next: { icon: SiNextdotjs, color: "currentColor" },
  nuxt: { icon: SiNuxt, color: "#00dc82" },
  typescript: { icon: SiTypescript, color: "#3178c6" },
  javascript: { icon: SiJavascript, color: "#f7df1e" },
  webpack: { icon: SiWebpack, color: "#8dd6f9" },
  vite: { icon: SiVite, color: "#9499ff" },
  zustand: { icon: Database, color: "#d9a066" },
  pinia: { icon: SiPinia, color: "#ffd859" },
  tailwind: { icon: SiTailwindcss, color: "#38bdf8" },
  vitest: { icon: SiVitest, color: "#6da13f" },
  jest: { icon: SiJest, color: "#c21325" },
  sonarqube: { icon: SiSonarqubeserver, color: "#4e9bcd" },
  nestjs: { icon: SiNestjs, color: "#e0234e" },
  rest: { icon: SiOpenapiinitiative, color: "#6ba539" },
  postgresql: { icon: SiPostgresql, color: "#4169e1" },
  typeorm: { icon: SiTypeorm, color: "#fe0803" },
  jwt: { icon: SiJsonwebtokens, color: "#d63aff" },
  aws: { icon: FaAws, color: "#ff9900" },
  azure: { icon: VscAzure, color: "#0089d6" },
  docker: { icon: SiDocker, color: "#2496ed" },
  git: { icon: SiGit, color: "#f05032" },
  gitlab: { icon: SiGitlab, color: "#fc6d26" },
  github: { icon: SiGithub, color: "currentColor" },
  bitbucket: { icon: SiBitbucket, color: "#2684ff" },
  stripe: { icon: SiStripe, color: "#635bff" },
  gemini: { icon: SiGooglegemini, color: "#8e75b2" },
  redux: { icon: SiRedux, color: "#764abc" },
  vuetify: { icon: SiVuetify, color: "#1867c0" },
  firebase: { icon: SiFirebase, color: "#ffca28" },
  chart: { icon: ChartColumn, color: "currentColor" },
  video: { icon: Video, color: "currentColor" },
  payments: { icon: CreditCard, color: "currentColor" },
  bem: { icon: SiBem, color: "currentColor" },
  excel: { icon: FileSpreadsheet, color: "#21a366" },
};

export function TechIcon({ name, className }: { name: TechIconKey; className?: string }) {
  const { icon: Icon, color } = ICONS[name];
  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      className={cn("size-4 shrink-0 transition-colors duration-300", className)}
      style={{ ["--brand" as string]: color }}
    />
  );
}
