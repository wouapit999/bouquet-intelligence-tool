import type { Severity, SectorKey } from "@/types";

export interface Alert {
  id: string;
  time: string;
  rule: string;
  sector: SectorKey;
  severity: Severity;
  source: string;
  status: "new" | "triaging" | "escalated" | "closed";
  asset: string;
}

/** DEMO / SAMPLE DATA ONLY. */
export const alerts: Alert[] = [
  { id: "ALR-88231", time: "2026-06-08T08:02:00Z", rule: "Credenciais em domínio typosquat", sector: "government", severity: "critical", source: "Email GW", status: "escalated", asset: "mail-gw-01" },
  { id: "ALR-88230", time: "2026-06-08T07:55:00Z", rule: "Varrimento de portas em segmento OT", sector: "energy", severity: "high", source: "IDS-OT", status: "triaging", asset: "sub-norte-plc" },
  { id: "ALR-88229", time: "2026-06-08T07:41:00Z", rule: "Pico de autenticações falhadas", sector: "finance", severity: "medium", source: "IdP", status: "new", asset: "idp-cluster" },
  { id: "ALR-88228", time: "2026-06-08T07:20:00Z", rule: "Beacon periódico para IP suspeito", sector: "government", severity: "high", source: "NDR", status: "new", asset: "wks-min-204" },
  { id: "ALR-88227", time: "2026-06-08T06:58:00Z", rule: "Carregamento de macro suspeita", sector: "health", severity: "medium", source: "EDR", status: "triaging", asset: "hsp-03-fs" },
  { id: "ALR-88226", time: "2026-06-08T06:30:00Z", rule: "Tráfego volumétrico anómalo", sector: "telecoms", severity: "low", source: "Flow", status: "closed", asset: "edge-rtr-09" },
  { id: "ALR-88225", time: "2026-06-08T06:05:00Z", rule: "Acesso fora de horário a registos", sector: "finance", severity: "medium", source: "UEBA", status: "new", asset: "core-banking" },
];

export const watchlists = [
  { id: "WL-1", name: "Infraestrutura MOSSEL TIDE", entries: 23, owner: "Threat Intel", updated: "2026-06-08" },
  { id: "WL-2", name: "Ativos OT críticos — Energia", entries: 41, owner: "Risco Infra.", updated: "2026-06-07" },
  { id: "WL-3", name: "VIP / contas executivas", entries: 18, owner: "SOC", updated: "2026-06-06" },
];

export const analystActivity = [
  { analyst: "Anabela Cossa", triaged: 34, escalated: 5, status: "online" },
  { analyst: "Hélder Matsinhe", triaged: 28, escalated: 3, status: "online" },
  { analyst: "Justino Mucavele", triaged: 12, escalated: 7, status: "ausente" },
];
