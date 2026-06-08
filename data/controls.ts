import type { ControlAssessment } from "@/types";

/** DEMO / SAMPLE DATA ONLY. */
export const controls: ControlAssessment[] = [
  { id: "CTL-01", sector: "energy", control: "Segmentação de rede OT/IT", framework: "National-Baseline", status: "partial", score: 58, lastReviewed: "2026-05-30T00:00:00Z", owner: "Lúcia Tembe" },
  { id: "CTL-02", sector: "energy", control: "Gestão de acesso privilegiado", framework: "ISO-27001", status: "implemented", score: 82, lastReviewed: "2026-05-22T00:00:00Z", owner: "Lúcia Tembe" },
  { id: "CTL-03", sector: "finance", control: "MFA resistente a phishing", framework: "NIST-CSF", status: "implemented", score: 90, lastReviewed: "2026-06-01T00:00:00Z", owner: "Equipa Banca" },
  { id: "CTL-04", sector: "finance", control: "Monitorização de transações", framework: "National-Baseline", status: "implemented", score: 88, lastReviewed: "2026-06-02T00:00:00Z", owner: "Equipa Banca" },
  { id: "CTL-05", sector: "government", control: "Inventário de ativos", framework: "NIST-CSF", status: "partial", score: 64, lastReviewed: "2026-05-18T00:00:00Z", owner: "CNC" },
  { id: "CTL-06", sector: "government", control: "Gestão de vulnerabilidades", framework: "ISO-27001", status: "partial", score: 61, lastReviewed: "2026-05-25T00:00:00Z", owner: "CNC" },
  { id: "CTL-07", sector: "water", control: "Telemetria autenticada", framework: "National-Baseline", status: "missing", score: 34, lastReviewed: "2026-05-10T00:00:00Z", owner: "Águas" },
  { id: "CTL-08", sector: "health", control: "Cópias de segurança imutáveis", framework: "NIST-CSF", status: "partial", score: 67, lastReviewed: "2026-05-28T00:00:00Z", owner: "Saúde" },
  { id: "CTL-09", sector: "telecoms", control: "Proteção anti-DDoS", framework: "National-Baseline", status: "implemented", score: 85, lastReviewed: "2026-06-03T00:00:00Z", owner: "Operadora A" },
  { id: "CTL-10", sector: "transport", control: "Resposta a incidentes documentada", framework: "ISO-27001", status: "partial", score: 70, lastReviewed: "2026-05-15T00:00:00Z", owner: "Portos" },
];

export const dependencies = [
  { from: "Energia", to: "Água", note: "Bombagem depende de energia" },
  { from: "Telecomunicações", to: "Finanças", note: "Pagamentos dependem de conectividade" },
  { from: "Energia", to: "Saúde", note: "Cadeia de frio e equipamento clínico" },
  { from: "Telecomunicações", to: "Governo", note: "Serviços de e-governação" },
];

export const disruptions = [
  { id: "DIS-22", sector: "energy", service: "Subestação Norte", duration: "47 min", date: "2026-06-06", cause: "Investigação OT preventiva" },
  { id: "DIS-21", sector: "finance", service: "Portal bancário", duration: "84 min", date: "2026-06-07", cause: "Mitigação DDoS" },
  { id: "DIS-20", sector: "health", service: "Registo clínico HSP-03", duration: "120 min", date: "2026-06-08", cause: "Contenção de ransomware" },
];
