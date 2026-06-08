import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading, DefensiveDisclaimer } from "@/components/site/marketing";

export const metadata: Metadata = {
  title: "Funcionalidades",
  description:
    "Capacidades completas de SOC, inteligência de ameaças, forense, resposta a incidentes e governação.",
};

export default function FeaturesPage() {
  return (
    <div className="space-y-20 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Funcionalidades"
          title="Operações defensivas completas"
          description="Desde a deteção até à supervisão, tudo integrado numa plataforma unificada."
        />
      </div>

      {features.map((f, i) => (
        <section key={f.title} className={i % 2 === 1 ? "bg-card/30" : ""}>
          <div
            className={`container py-12 ${
              i % 2 === 1
                ? "grid items-center gap-10 lg:grid-cols-2"
                : "grid items-center gap-10 lg:grid-cols-2-reverse"
            }`}
          >
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                {f.title}
              </h2>
              <p className="mt-3 text-muted-foreground">{f.description}</p>
              <ul className="mt-6 space-y-2">
                {f.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-severity-low" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border bg-card/60 p-8 text-center text-muted-foreground">
              {f.icon}
            </div>
          </div>
        </section>
      ))}

      <div className="container">
        <DefensiveDisclaimer />
      </div>

      <div className="border-t">
        <div className="container py-12 text-center">
          <h2 className="text-2xl font-semibold">Pronto para começar?</h2>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link href="/request-demo">
                Pedir Demo <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contactar</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    title: "SOC Nacional",
    description: "Centralizar alertas, triagem e escalação em tempo real.",
    points: [
      "Ingestão de múltiplas fontes (EDR, NDR, IDS, logs, etc.)",
      "Filtragem e priorização por severidade e sectores",
      "Triagem baseada em watchlists e IOCs",
      "Visão de ativos e correlação de ameaças",
      "Painel de analistas e SLAs",
    ],
    icon: "🚨",
  },
  {
    title: "Threat Intelligence Workbench",
    description:
      "Investigar IOCs, atores e campanhas de forma colaborativa e documentada.",
    points: [
      "Repositório de IOCs com confiança e tags",
      "Perfis de atores e análise TTP",
      "Rastreamento de campanhas e links",
      "Notas e anotações estruturadas",
      "Compositor de relatórios com exportação controlada",
    ],
    icon: "🎯",
  },
  {
    title: "Forense & Evidência",
    description:
      "Recolha, custódia e análise de evidência digital com rastreabilidade total.",
    points: [
      "Formulário de intake de evidência estruturado",
      "Timeline de cadeia de custódia (quem, quando, o quê)",
      "Verificação de hash e selagem criptográfica",
      "Repositório de amostras de malware",
      "Pacotes de exportação compilados e auditados",
    ],
    icon: "🔬",
  },
  {
    title: "Resposta a Incidentes",
    description:
      "Orquestração de casos, playbooks e revisão de aprendizagem.",
    points: [
      "Gestão de casos com equipa atribuída",
      "Playbooks por categoria de ameaça",
      "Acompanhamento de SLA e escalação",
      "Timeline do incidente e notas",
      "Relatório de revisão pós-incidente",
    ],
    icon: "🚁",
  },
  {
    title: "Proteção de Infraestrutura Crítica",
    description: "Avaliação de controlos, mapeamento de dependências e riscos.",
    points: [
      "Checklist de controlos por framework (NIST, ISO, nacional)",
      "Pontuação de maturidade por sector",
      "Mapa de dependências entre sectores",
      "Registo de disrupções e incidentes de impacto",
      "Alertas de risco sectorial",
    ],
    icon: "🏭",
  },
  {
    title: "Formação & Sensibilização",
    description: "Catálogo de cursos, simulações e métricas de adoção.",
    points: [
      "Trilhos de aprendizagem por papel",
      "Simulações de phishing com feedback",
      "Certificados e emblemas",
      "Métricas de conclusão por sector",
      "Plano de adoção nacional",
    ],
    icon: "🎓",
  },
];
