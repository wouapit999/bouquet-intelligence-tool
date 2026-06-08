import type { ExecutiveMetric, TimeseriesPoint } from "@/types";

/** DEMO / SAMPLE DATA ONLY. */
export const nationalReadiness = 73; // 0-100

export const executiveMetrics: ExecutiveMetric[] = [
  { id: "EM-1", label: "Prontidão Nacional", value: 73, unit: "score", trend: "up", delta: 4, period: "vs. trimestre anterior" },
  { id: "EM-2", label: "Incidentes Abertos", value: 24, unit: "count", trend: "down", delta: 6, period: "vs. semana anterior" },
  { id: "EM-3", label: "Tempo Médio de Contenção", value: 92, unit: "count", trend: "down", delta: 18, period: "minutos (mediana)" },
  { id: "EM-4", label: "Cobertura de Formação", value: 81, unit: "%", trend: "up", delta: 7, period: "funcionários ativos" },
];

export const incidentTrend: TimeseriesPoint[] = [
  { label: "Seg", value: 7 },
  { label: "Ter", value: 5 },
  { label: "Qua", value: 9 },
  { label: "Qui", value: 6 },
  { label: "Sex", value: 8 },
  { label: "Sáb", value: 3 },
  { label: "Dom", value: 4 },
];

export const iocTrend: TimeseriesPoint[] = [
  { label: "S1", value: 120 },
  { label: "S2", value: 168 },
  { label: "S3", value: 142 },
  { label: "S4", value: 205 },
  { label: "S5", value: 233 },
  { label: "S6", value: 261 },
];

export const severityDistribution = [
  { label: "Crítico", value: 5 },
  { label: "Alto", value: 9 },
  { label: "Médio", value: 7 },
  { label: "Baixo", value: 3 },
];

export const sectorMaturity = [
  { label: "Governo", value: 74 },
  { label: "Telecom", value: 81 },
  { label: "Energia", value: 63 },
  { label: "Finanças", value: 86 },
  { label: "Água", value: 58 },
  { label: "Saúde", value: 67 },
];

export const topRisks = [
  { id: "R-1", title: "Exposição OT em energia e água", level: "critical", trend: "up" },
  { id: "R-2", title: "Phishing dirigido ao sector público", level: "high", trend: "up" },
  { id: "R-3", title: "Dependência de fornecedores de telecom", level: "high", trend: "flat" },
  { id: "R-4", title: "Lacunas de cópias de segurança na saúde", level: "medium", trend: "down" },
] as const;
