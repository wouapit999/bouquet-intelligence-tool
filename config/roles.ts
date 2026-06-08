import type { Role, RoleKey } from "@/types";

/**
 * Front-end demo role model. These permissions drive *navigation emphasis*
 * and visible UI affordances only — they are NOT a security boundary. A real
 * deployment must enforce authorization server-side with audited RBAC.
 */
export const roles: Record<RoleKey, Role> = {
  "soc-analyst": {
    key: "soc-analyst",
    name: "Analista SOC",
    description: "Triagem de alertas, monitorização e escalonamento de incidentes.",
    modules: ["dashboard", "soc", "threat-intel", "incidents"],
    permissions: {
      canApproveExports: false,
      canEditEvidence: false,
      canManageUsers: false,
      canViewOversight: false,
    },
  },
  "threat-intel-analyst": {
    key: "threat-intel-analyst",
    name: "Analista de Threat Intel",
    description: "Investigação de IOCs, atores e campanhas; produção de relatórios.",
    modules: ["dashboard", "threat-intel", "soc", "executive"],
    permissions: {
      canApproveExports: false,
      canEditEvidence: false,
      canManageUsers: false,
      canViewOversight: false,
    },
  },
  "forensics-examiner": {
    key: "forensics-examiner",
    name: "Examinador Forense",
    description: "Recolha de evidência, cadeia de custódia e análise de artefactos.",
    modules: ["dashboard", "forensics", "incidents"],
    permissions: {
      canApproveExports: false,
      canEditEvidence: true,
      canManageUsers: false,
      canViewOversight: false,
    },
  },
  "incident-response-lead": {
    key: "incident-response-lead",
    name: "Líder de Resposta a Incidentes",
    description: "Gestão de casos, playbooks, SLAs e revisão pós-incidente.",
    modules: ["dashboard", "incidents", "soc", "forensics", "executive"],
    permissions: {
      canApproveExports: true,
      canEditEvidence: true,
      canManageUsers: false,
      canViewOversight: false,
    },
  },
  "infrastructure-risk-officer": {
    key: "infrastructure-risk-officer",
    name: "Oficial de Risco de Infraestrutura",
    description: "Avaliação de controlos, conformidade e risco sectorial.",
    modules: ["dashboard", "critical-infrastructure", "executive"],
    permissions: {
      canApproveExports: false,
      canEditEvidence: false,
      canManageUsers: false,
      canViewOversight: false,
    },
  },
  "training-manager": {
    key: "training-manager",
    name: "Gestor de Formação",
    description: "Catálogo de formação, simulações e métricas de adoção.",
    modules: ["dashboard", "training"],
    permissions: {
      canApproveExports: false,
      canEditEvidence: false,
      canManageUsers: false,
      canViewOversight: false,
    },
  },
  "oversight-legal-reviewer": {
    key: "oversight-legal-reviewer",
    name: "Revisor de Supervisão / Legal",
    description: "Auditoria, aprovações de exportação sensível e controlos de privacidade.",
    modules: ["dashboard", "oversight", "incidents", "executive"],
    permissions: {
      canApproveExports: true,
      canEditEvidence: false,
      canManageUsers: false,
      canViewOversight: true,
    },
  },
  "executive-viewer": {
    key: "executive-viewer",
    name: "Visualizador Executivo",
    description: "Postura nacional, principais riscos e resumos executivos.",
    modules: ["dashboard", "executive"],
    permissions: {
      canApproveExports: false,
      canEditEvidence: false,
      canManageUsers: false,
      canViewOversight: false,
    },
  },
  "system-administrator": {
    key: "system-administrator",
    name: "Administrador do Sistema",
    description: "Gestão de utilizadores, papéis, localização e ambiente.",
    modules: [
      "dashboard",
      "soc",
      "threat-intel",
      "forensics",
      "incidents",
      "critical-infrastructure",
      "training",
      "oversight",
      "executive",
      "settings",
    ],
    permissions: {
      canApproveExports: true,
      canEditEvidence: true,
      canManageUsers: true,
      canViewOversight: true,
    },
  },
};

export const roleList = Object.values(roles);

export const defaultRole: RoleKey = "system-administrator";
