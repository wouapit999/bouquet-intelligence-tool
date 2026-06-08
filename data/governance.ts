import type { ApprovalRequest, AuditLog, Report } from "@/types";

/** DEMO / SAMPLE DATA ONLY. */
export const auditLogs: AuditLog[] = [
  { id: "LOG-77120", at: "2026-06-08T08:10:00Z", actor: "Telma Chissano", role: "system-administrator", action: "Alterou papel de utilizador", target: "U-003", outcome: "success", ip: "10.20.x.x" },
  { id: "LOG-77119", at: "2026-06-08T07:58:00Z", actor: "Salomé Nhampossa", role: "oversight-legal-reviewer", action: "Reviu pedido de exportação", target: "APR-3309", outcome: "pending", ip: "10.20.x.x" },
  { id: "LOG-77118", at: "2026-06-08T07:41:00Z", actor: "Anabela Cossa", role: "soc-analyst", action: "Escalou incidente", target: "INC-2026-0481", outcome: "success", ip: "10.21.x.x" },
  { id: "LOG-77117", at: "2026-06-08T06:32:00Z", actor: "Ifigénia Bila", role: "forensics-examiner", action: "Selou evidência", target: "EV-5521", outcome: "success", ip: "10.22.x.x" },
  { id: "LOG-77116", at: "2026-06-08T05:15:00Z", actor: "Hélder Matsinhe", role: "threat-intel-analyst", action: "Tentou exportar relatório restrito", target: "RPT-2201", outcome: "denied", ip: "10.21.x.x" },
  { id: "LOG-77115", at: "2026-06-07T23:48:00Z", actor: "Justino Mucavele", role: "incident-response-lead", action: "Atualizou playbook", target: "PB-ransomware", outcome: "success", ip: "10.23.x.x" },
];

export const approvals: ApprovalRequest[] = [
  { id: "APR-3309", type: "evidence-export", requestedBy: "Justino Mucavele", requestedAt: "2026-06-08T07:30:00Z", justification: "Partilha com procuradoria no âmbito do CASE-0479.", status: "pending", sensitivity: "high" },
  { id: "APR-3308", type: "sensitive-report", requestedBy: "Hélder Matsinhe", requestedAt: "2026-06-08T06:00:00Z", justification: "Briefing executivo sobre campanha MOSSEL TIDE.", status: "pending", sensitivity: "medium" },
  { id: "APR-3307", type: "access-grant", requestedBy: "Telma Chissano", requestedAt: "2026-06-07T16:20:00Z", justification: "Acesso temporário de auditor externo (somente leitura).", status: "approved", reviewer: "Salomé Nhampossa", sensitivity: "low" },
  { id: "APR-3306", type: "data-retention", requestedBy: "Salomé Nhampossa", requestedAt: "2026-06-06T10:00:00Z", justification: "Prolongar retenção de logs do CASE-0468 por 180 dias.", status: "approved", reviewer: "Salomé Nhampossa", sensitivity: "medium" },
];

export const reports: Report[] = [
  { id: "RPT-2203", title: "Briefing de Intel — Maré de Credenciais", type: "intel-brief", classification: "restricted", author: "Hélder Matsinhe", createdAt: "2026-06-08T06:10:00Z", status: "review", summary: "Síntese da campanha MOSSEL TIDE e IOCs associados." },
  { id: "RPT-2202", title: "Relatório de Incidente — Ransomware Saúde", type: "incident-report", classification: "confidential", author: "Justino Mucavele", createdAt: "2026-06-08T04:00:00Z", status: "draft", summary: "Linha temporal de contenção e recomendações." },
  { id: "RPT-2201", title: "Resumo Executivo — Postura Nacional", type: "executive-summary", classification: "internal", author: "Armando Sitoe", createdAt: "2026-06-05T09:00:00Z", status: "published", summary: "Indicadores de prontidão e principais riscos do trimestre." },
];

export const retentionPolicies = [
  { id: "RET-1", category: "Logs SOC", period: "90 dias", legalBasis: "Política nacional de retenção" },
  { id: "RET-2", category: "Evidência forense", period: "Duração do processo + 1 ano", legalBasis: "Requisito judicial" },
  { id: "RET-3", category: "Dados pessoais", period: "Mínimo necessário", legalBasis: "Proteção de dados" },
];
