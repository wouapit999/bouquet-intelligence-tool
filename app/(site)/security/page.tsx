import { Metadata } from "next";
import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeading, DefensiveDisclaimer } from "@/components/site/marketing";

export const metadata: Metadata = { title: "Segurança & Conformidade", description: "Postura de segurança e conformidade." };

export default function SecurityPage() {
  return (
    <div className="space-y-20 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Segurança"
          title="Construído para escrutínio governamental"
          description="Transparência, auditoria e conformidade em cada componente."
        />
      </div>

      <div className="container grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">Controlos de segurança</h2>
          <ul className="mt-6 space-y-3">
            {controls.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-severity-low" />
                <span className="text-sm">{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border bg-card/60 p-8">
          <h3 className="font-semibold">Padrões aplicáveis</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>• NIST Cybersecurity Framework (CSF)</li>
            <li>• ISO/IEC 27001 (Information Security)</li>
            <li>• Baselines nacionais de ciberdefesa</li>
            <li>• Regulamentos de proteção de dados</li>
          </ul>
        </div>
      </div>

      <div className="border-y bg-card/30">
        <div className="container py-12">
          <DefensiveDisclaimer />
        </div>
      </div>
    </div>
  );
}

const controls = [
  "Autenticação e autorização baseada em papéis (RBAC)",
  "Encriptação em trânsito (TLS) e em repouso",
  "Registo de auditoria de todas as ações sensíveis",
  "Controlo de acesso ao código (GitHub)",
  "Validação de entrada e saída em todas as APIs",
  "Proteção contra injeção (SQL, XSS, CSRF)",
  "Atualizações regulares de dependências",
  "Testes de segurança e revisões de código",
];
