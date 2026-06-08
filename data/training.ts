import type { TrainingCourse } from "@/types";

/** DEMO / SAMPLE DATA ONLY. */
export const courses: TrainingCourse[] = [
  { id: "CRS-01", title: "Higiene Cibernética Essencial", track: "awareness", durationMinutes: 45, enrolled: 1840, completed: 1502, mandatory: true },
  { id: "CRS-02", title: "Reconhecer Phishing e Fraude", track: "awareness", durationMinutes: 30, enrolled: 1840, completed: 1377, mandatory: true },
  { id: "CRS-03", title: "Fundamentos de Triagem SOC", track: "soc", durationMinutes: 120, enrolled: 142, completed: 98, mandatory: false },
  { id: "CRS-04", title: "Cadeia de Custódia Digital", track: "forensics", durationMinutes: 180, enrolled: 56, completed: 41, mandatory: false },
  { id: "CRS-05", title: "Liderança em Crise Cibernética", track: "leadership", durationMinutes: 90, enrolled: 64, completed: 39, mandatory: false },
  { id: "CRS-06", title: "Playbooks de Resposta a Incidentes", track: "incident-response", durationMinutes: 150, enrolled: 88, completed: 67, mandatory: false },
];

export const phishingSimulations = [
  { id: "SIM-09", name: "Campanha Simulada — Folha Salarial", sent: 1840, reported: 1190, clicked: 214, date: "2026-05-30" },
  { id: "SIM-08", name: "Campanha Simulada — Portal e-Gov", sent: 1810, reported: 1042, clicked: 301, date: "2026-04-28" },
];

export const adoptionBySector = [
  { label: "Governo", value: 78 },
  { label: "Telecom", value: 71 },
  { label: "Energia", value: 64 },
  { label: "Finanças", value: 88 },
  { label: "Água", value: 52 },
  { label: "Saúde", value: 60 },
];
