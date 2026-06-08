import {
  LayoutDashboard,
  ShieldAlert,
  Crosshair,
  FlaskConical,
  Siren,
  Factory,
  GraduationCap,
  Scale,
  BarChart3,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface AppNavItem {
  key: string;
  title: string;
  titleEn: string;
  href: string;
  icon: LucideIcon;
  /** Module key used to gate by role. */
  module: string;
  group: "operations" | "intelligence" | "governance" | "system";
}

export const appNav: AppNavItem[] = [
  {
    key: "dashboard",
    title: "Painel",
    titleEn: "Dashboard",
    href: "/app/dashboard",
    icon: LayoutDashboard,
    module: "dashboard",
    group: "operations",
  },
  {
    key: "soc",
    title: "SOC Nacional",
    titleEn: "National SOC",
    href: "/app/soc",
    icon: ShieldAlert,
    module: "soc",
    group: "operations",
  },
  {
    key: "incidents",
    title: "Resposta a Incidentes",
    titleEn: "Incident Response",
    href: "/app/incidents",
    icon: Siren,
    module: "incidents",
    group: "operations",
  },
  {
    key: "threat-intel",
    title: "Threat Intelligence",
    titleEn: "Threat Intelligence",
    href: "/app/threat-intel",
    icon: Crosshair,
    module: "threat-intel",
    group: "intelligence",
  },
  {
    key: "forensics",
    title: "Forense & Evidência",
    titleEn: "Forensics & Evidence",
    href: "/app/forensics",
    icon: FlaskConical,
    module: "forensics",
    group: "intelligence",
  },
  {
    key: "critical-infrastructure",
    title: "Infraestrutura Crítica",
    titleEn: "Critical Infrastructure",
    href: "/app/critical-infrastructure",
    icon: Factory,
    module: "critical-infrastructure",
    group: "intelligence",
  },
  {
    key: "training",
    title: "Formação & Sensibilização",
    titleEn: "Training & Awareness",
    href: "/app/training",
    icon: GraduationCap,
    module: "training",
    group: "governance",
  },
  {
    key: "oversight",
    title: "Supervisão",
    titleEn: "Governance / Oversight",
    href: "/app/oversight",
    icon: Scale,
    module: "oversight",
    group: "governance",
  },
  {
    key: "executive",
    title: "Centro Executivo",
    titleEn: "Executive Briefing",
    href: "/app/executive",
    icon: BarChart3,
    module: "executive",
    group: "governance",
  },
  {
    key: "settings",
    title: "Administração",
    titleEn: "Administration",
    href: "/app/settings",
    icon: Settings,
    module: "settings",
    group: "system",
  },
];

export const navGroups: { key: AppNavItem["group"]; title: string }[] = [
  { key: "operations", title: "Operações" },
  { key: "intelligence", title: "Inteligência" },
  { key: "governance", title: "Governação" },
  { key: "system", title: "Sistema" },
];
