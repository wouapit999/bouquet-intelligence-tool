import type { Sector } from "@/types";

/** DEMO / SAMPLE DATA ONLY — fictional national programme. */
export const sectors: Sector[] = [
  {
    key: "government",
    name: "Governo",
    description: "Ministérios, serviços públicos e plataformas de e-governação.",
    readinessScore: 74,
    openIncidents: 6,
    monitoredAssets: 412,
    criticality: "high",
  },
  {
    key: "telecoms",
    name: "Telecomunicações",
    description: "Operadoras móveis, fibra nacional e pontos de troca de tráfego.",
    readinessScore: 81,
    openIncidents: 3,
    monitoredAssets: 286,
    criticality: "critical",
  },
  {
    key: "energy",
    name: "Energia",
    description: "Geração, transmissão e SCADA de distribuição eléctrica.",
    readinessScore: 63,
    openIncidents: 4,
    monitoredAssets: 198,
    criticality: "critical",
  },
  {
    key: "finance",
    name: "Finanças",
    description: "Banca, sistemas de pagamento e mobile money.",
    readinessScore: 86,
    openIncidents: 5,
    monitoredAssets: 341,
    criticality: "critical",
  },
  {
    key: "water",
    name: "Água",
    description: "Tratamento, abastecimento e telemetria de redes de água.",
    readinessScore: 58,
    openIncidents: 2,
    monitoredAssets: 117,
    criticality: "high",
  },
  {
    key: "health",
    name: "Saúde",
    description: "Hospitais centrais, registos clínicos e cadeia de frio.",
    readinessScore: 67,
    openIncidents: 3,
    monitoredAssets: 154,
    criticality: "high",
  },
  {
    key: "transport",
    name: "Transportes",
    description: "Portos, aeroportos e corredores logísticos.",
    readinessScore: 71,
    openIncidents: 1,
    monitoredAssets: 132,
    criticality: "medium",
  },
];

export const sectorName = (key: string): string =>
  sectors.find((s) => s.key === key)?.name ?? key;
