/**
 * Bouquet-Intelligence Tool — Core domain types.
 *
 * All entities below back DEMO / SAMPLE DATA ONLY in this build. They are
 * intentionally framed around lawful, defensive cyber operations: SOC triage,
 * threat intelligence, forensics governance, incident response, critical
 * infrastructure protection, training, and oversight.
 */

export type Severity = "critical" | "high" | "medium" | "low" | "info";

export type SectorKey =
  | "government"
  | "telecoms"
  | "energy"
  | "finance"
  | "water"
  | "health"
  | "transport";

export type RoleKey =
  | "soc-analyst"
  | "threat-intel-analyst"
  | "forensics-examiner"
  | "incident-response-lead"
  | "infrastructure-risk-officer"
  | "training-manager"
  | "oversight-legal-reviewer"
  | "executive-viewer"
  | "system-administrator";

export type Locale = "pt" | "en";

export interface Role {
  key: RoleKey;
  name: string;
  description: string;
  /** Module keys this role can open. */
  modules: string[];
  /** Coarse capability flags used by the demo permission layer. */
  permissions: {
    canApproveExports: boolean;
    canEditEvidence: boolean;
    canManageUsers: boolean;
    canViewOversight: boolean;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: RoleKey;
  sector?: SectorKey;
  organization: string;
  active: boolean;
  lastSeen: string; // ISO date
  avatarInitials: string;
}

export interface Sector {
  key: SectorKey;
  name: string;
  description: string;
  readinessScore: number; // 0-100
  openIncidents: number;
  monitoredAssets: number;
  criticality: Severity;
}

export interface Asset {
  id: string;
  name: string;
  sector: SectorKey;
  type: "server" | "network" | "endpoint" | "ics-scada" | "cloud" | "service";
  owner: string;
  exposure: Severity;
  lastAssessed: string;
}

export interface Incident {
  id: string;
  title: string;
  sector: SectorKey;
  severity: Severity;
  status: "new" | "triage" | "investigating" | "contained" | "resolved";
  category:
    | "phishing"
    | "ransomware"
    | "website-compromise"
    | "ddos"
    | "insider-risk"
    | "fraud"
    | "data-exposure";
  assignee: string;
  createdAt: string;
  updatedAt: string;
  slaDueAt: string;
  summary: string;
}

export interface IOC {
  id: string;
  value: string;
  type: "ip" | "domain" | "url" | "file-hash" | "email";
  confidence: number; // 0-100
  severity: Severity;
  firstSeen: string;
  lastSeen: string;
  source: string;
  tags: string[];
  linkedActor?: string;
}

export interface ThreatActor {
  id: string;
  name: string;
  aliases: string[];
  motivation: "espionage" | "financial" | "hacktivism" | "disruption";
  sophistication: "low" | "moderate" | "high" | "advanced";
  targetedSectors: SectorKey[];
  ttps: string[]; // MITRE ATT&CK technique IDs
  summary: string;
  active: boolean;
}

export interface Campaign {
  id: string;
  name: string;
  actor: string;
  status: "active" | "monitoring" | "dormant" | "closed";
  firstObserved: string;
  lastActivity: string;
  affectedSectors: SectorKey[];
  iocCount: number;
  confidence: number;
}

export interface EvidenceItem {
  id: string;
  caseId: string;
  label: string;
  type: "disk-image" | "memory" | "log" | "network-capture" | "document" | "malware-sample";
  sha256: string;
  collectedBy: string;
  collectedAt: string;
  custodyEvents: CustodyEvent[];
  sealed: boolean;
}

export interface CustodyEvent {
  at: string;
  actor: string;
  action: "collected" | "transferred" | "analyzed" | "sealed" | "exported";
  note: string;
}

export interface ControlAssessment {
  id: string;
  sector: SectorKey;
  control: string;
  framework: "NIST-CSF" | "ISO-27001" | "National-Baseline";
  status: "implemented" | "partial" | "missing" | "not-applicable";
  score: number; // 0-100
  lastReviewed: string;
  owner: string;
}

export interface TrainingCourse {
  id: string;
  title: string;
  track: "awareness" | "soc" | "forensics" | "leadership" | "incident-response";
  durationMinutes: number;
  enrolled: number;
  completed: number;
  mandatory: boolean;
}

export interface AuditLog {
  id: string;
  at: string;
  actor: string;
  role: RoleKey;
  action: string;
  target: string;
  outcome: "success" | "denied" | "pending";
  ip: string;
}

export interface ApprovalRequest {
  id: string;
  type: "evidence-export" | "sensitive-report" | "data-retention" | "access-grant";
  requestedBy: string;
  requestedAt: string;
  justification: string;
  status: "pending" | "approved" | "rejected";
  reviewer?: string;
  sensitivity: Severity;
}

export interface ExecutiveMetric {
  id: string;
  label: string;
  value: number;
  unit: "%" | "count" | "score";
  trend: "up" | "down" | "flat";
  delta: number;
  period: string;
}

export interface Report {
  id: string;
  title: string;
  type: "intel-brief" | "incident-report" | "executive-summary" | "forensic-report";
  classification: "public" | "internal" | "restricted" | "confidential";
  author: string;
  createdAt: string;
  status: "draft" | "review" | "published";
  summary: string;
}

export interface TimeseriesPoint {
  label: string;
  value: number;
  secondary?: number;
}
