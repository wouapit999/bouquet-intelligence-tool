import type { Incident } from "@/types";

/** DEMO / SAMPLE DATA ONLY. */
export const incidents: Incident[] = [
  {
    id: "INC-2026-0481",
    title: "Campanha de phishing dirigida a contas ministeriais",
    sector: "government",
    severity: "high",
    status: "investigating",
    category: "phishing",
    assignee: "Anabela Cossa",
    createdAt: "2026-06-08T05:12:00Z",
    updatedAt: "2026-06-08T07:48:00Z",
    slaDueAt: "2026-06-08T17:12:00Z",
    summary:
      "Vários funcionários reportaram e-mails que imitam o portal de e-governação. Páginas de recolha de credenciais já submetidas para bloqueio.",
  },
  {
    id: "INC-2026-0479",
    title: "Tentativa de ransomware contida em servidor de ficheiros",
    sector: "health",
    severity: "critical",
    status: "contained",
    category: "ransomware",
    assignee: "Justino Mucavele",
    createdAt: "2026-06-07T22:03:00Z",
    updatedAt: "2026-06-08T02:30:00Z",
    slaDueAt: "2026-06-08T04:03:00Z",
    summary:
      "Detecção precoce isolou o host antes da cifragem em massa. Cópias de seguranca verificadas; investigação forense em curso.",
  },
  {
    id: "INC-2026-0476",
    title: "Pico de tráfego DDoS contra portal bancário",
    sector: "finance",
    severity: "high",
    status: "resolved",
    category: "ddos",
    assignee: "Hélder Matsinhe",
    createdAt: "2026-06-07T13:40:00Z",
    updatedAt: "2026-06-07T15:05:00Z",
    slaDueAt: "2026-06-07T19:40:00Z",
    summary:
      "Volumetria mitigada por scrubbing a montante. Serviço restabelecido em 84 minutos sem perda de dados.",
  },
  {
    id: "INC-2026-0474",
    title: "Desfiguração de página institucional municipal",
    sector: "government",
    severity: "medium",
    status: "triage",
    category: "website-compromise",
    assignee: "Anabela Cossa",
    createdAt: "2026-06-07T09:18:00Z",
    updatedAt: "2026-06-07T10:02:00Z",
    slaDueAt: "2026-06-08T09:18:00Z",
    summary:
      "Plugin desatualizado explorado para alterar a página inicial. Conteúdo restaurado; análise de causa-raiz pendente.",
  },
  {
    id: "INC-2026-0470",
    title: "Acesso anómalo de colaborador a registos sensíveis",
    sector: "finance",
    severity: "medium",
    status: "new",
    category: "insider-risk",
    assignee: "Salomé Nhampossa",
    createdAt: "2026-06-08T06:55:00Z",
    updatedAt: "2026-06-08T06:55:00Z",
    slaDueAt: "2026-06-09T06:55:00Z",
    summary:
      "Padrão de consultas fora de horário sinalizado por UEBA. Revisão sob supervisão legal antes de qualquer ação.",
  },
  {
    id: "INC-2026-0468",
    title: "Anomalia em telemetria SCADA de subestação",
    sector: "energy",
    severity: "critical",
    status: "investigating",
    category: "data-exposure",
    assignee: "Lúcia Tembe",
    createdAt: "2026-06-06T19:22:00Z",
    updatedAt: "2026-06-08T01:11:00Z",
    slaDueAt: "2026-06-07T07:22:00Z",
    summary:
      "Leituras inconsistentes correlacionadas com varrimento não autorizado da rede OT. Segmentação reforçada.",
  },
  {
    id: "INC-2026-0465",
    title: "Fraude por engenharia social em mobile money",
    sector: "finance",
    severity: "low",
    status: "resolved",
    category: "fraud",
    assignee: "Hélder Matsinhe",
    createdAt: "2026-06-05T08:00:00Z",
    updatedAt: "2026-06-06T12:00:00Z",
    slaDueAt: "2026-06-06T08:00:00Z",
    summary:
      "Conjunto de transações fraudulentas revertido; alerta de sensibilização emitido aos utilizadores afetados.",
  },
];

export const playbooks = [
  { key: "phishing", title: "Phishing", steps: 8, owner: "SOC", category: "phishing" },
  { key: "ransomware", title: "Ransomware", steps: 11, owner: "CSIRT", category: "ransomware" },
  { key: "website-compromise", title: "Compromisso de Website", steps: 7, owner: "SOC", category: "website-compromise" },
  { key: "ddos", title: "DDoS", steps: 6, owner: "NOC/SOC", category: "ddos" },
  { key: "insider-risk", title: "Risco Interno", steps: 9, owner: "Supervisão", category: "insider-risk" },
  { key: "fraud", title: "Fraude", steps: 8, owner: "Finanças/SOC", category: "fraud" },
] as const;
