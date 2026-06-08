import type { EvidenceItem } from "@/types";

/** DEMO / SAMPLE DATA ONLY. */
export const evidence: EvidenceItem[] = [
  {
    id: "EV-5521",
    caseId: "CASE-0479",
    label: "Imagem de disco — servidor de ficheiros HSP-03",
    type: "disk-image",
    sha256: "a4f1c0e9b7…d2",
    collectedBy: "Ifigénia Bila",
    collectedAt: "2026-06-08T03:10:00Z",
    sealed: true,
    custodyEvents: [
      { at: "2026-06-08T03:10:00Z", actor: "Ifigénia Bila", action: "collected", note: "Aquisição com bloqueador de escrita." },
      { at: "2026-06-08T03:55:00Z", actor: "Ifigénia Bila", action: "sealed", note: "Hash verificado e selado." },
    ],
  },
  {
    id: "EV-5522",
    caseId: "CASE-0479",
    label: "Captura de memória volátil",
    type: "memory",
    sha256: "77be41aa90…5c",
    collectedBy: "Ifigénia Bila",
    collectedAt: "2026-06-08T03:22:00Z",
    sealed: true,
    custodyEvents: [
      { at: "2026-06-08T03:22:00Z", actor: "Ifigénia Bila", action: "collected", note: "Dump antes do desligamento." },
      { at: "2026-06-08T05:00:00Z", actor: "Justino Mucavele", action: "analyzed", note: "Triagem de processos suspeitos." },
    ],
  },
  {
    id: "EV-5523",
    caseId: "CASE-0481",
    label: "Cabeçalhos de e-mail — campanha phishing",
    type: "document",
    sha256: "0c19fe22ab…91",
    collectedBy: "Anabela Cossa",
    collectedAt: "2026-06-08T06:40:00Z",
    sealed: false,
    custodyEvents: [
      { at: "2026-06-08T06:40:00Z", actor: "Anabela Cossa", action: "collected", note: "Exportado do gateway de e-mail." },
    ],
  },
  {
    id: "EV-5524",
    caseId: "CASE-0468",
    label: "Captura de rede — segmento OT",
    type: "network-capture",
    sha256: "ee5510cc77…3a",
    collectedBy: "Lúcia Tembe",
    collectedAt: "2026-06-07T20:05:00Z",
    sealed: true,
    custodyEvents: [
      { at: "2026-06-07T20:05:00Z", actor: "Lúcia Tembe", action: "collected", note: "TAP passivo na subestação." },
      { at: "2026-06-07T23:30:00Z", actor: "Ifigénia Bila", action: "transferred", note: "Transferido para laboratório." },
    ],
  },
];

export const malwareSamples = [
  { id: "MAL-118", name: "loader.bin", family: "InkLoader", caseId: "CASE-0479", status: "Em análise (sandbox isolada)" },
  { id: "MAL-117", name: "macro-doc.bin", family: "TideLure", caseId: "CASE-0481", status: "Classificado" },
];

export const caseFolders = [
  { id: "CASE-0479", title: "Tentativa de ransomware — Saúde", items: 6, status: "Aberto", lead: "Justino Mucavele" },
  { id: "CASE-0481", title: "Campanha de phishing — Governo", items: 4, status: "Aberto", lead: "Anabela Cossa" },
  { id: "CASE-0468", title: "Anomalia SCADA — Energia", items: 9, status: "Aberto", lead: "Lúcia Tembe" },
  { id: "CASE-0455", title: "Fraude mobile money — Finanças", items: 12, status: "Encerrado", lead: "Hélder Matsinhe" },
];
