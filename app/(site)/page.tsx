import Link from "next/link";
import {
  ArrowRight,
  ShieldAlert,
  Crosshair,
  FlaskConical,
  Siren,
  Factory,
  GraduationCap,
  Scale,
  BarChart3,
  Lock,
  Activity,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SeverityBadge } from "@/components/ui/badge";
import {
  SectionHeading,
  FeatureCard,
  StatTile,
  DefensiveDisclaimer,
  Eyebrow,
} from "@/components/site/marketing";
import { sectors } from "@/data/sectors";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        <div className="container relative py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Plataforma Nacional de Resiliência Cibernética</Eyebrow>
            <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Defesa cibernética unificada para a{" "}
              <span className="text-gold">resiliência nacional</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              {siteConfig.name} reúne SOC nacional, inteligência de ameaças,
              governação forense, resposta a incidentes e proteção de
              infraestrutura crítica — com supervisão lawful e auditável em cada
              passo.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" variant="gold">
                <Link href={siteConfig.links.requestDemo}>
                  Pedir Demonstração <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={siteConfig.links.platform}>Explorar Plataforma</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Ambiente de demonstração ·{" "}
              <span className="font-medium text-gold">DEMO / SAMPLE DATA ONLY</span>
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            <StatTile value="7" label="Sectores monitorizados" />
            <StatTile value="73" label="Índice de prontidão nacional" />
            <StatTile value="< 92 min" label="Tempo mediano de contenção" />
            <StatTile value="100%" label="Ações auditadas" />
          </div>
        </div>
      </section>

      {/* Product overview */}
      <section className="container py-20">
        <SectionHeading
          align="center"
          eyebrow="Visão Geral"
          title="Uma plataforma, duas camadas"
          description="Uma presença pública credível e uma aplicação segura para operações — desenhada para escrutínio de nível governamental."
        />
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <span className="grid size-11 place-items-center rounded-lg bg-gold/15 text-gold">
                <Activity className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">Presença pública</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Site institucional para descoberta, confiança e captação de
                interesse — com SEO, metadados sociais e mensagens de governação.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
                <Lock className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">Aplicação segura</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Painéis e fluxos operacionais com controlo de acesso por papel,
                aprovações e trilhos de auditoria de ponta a ponta.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y bg-card/30">
        <div className="container py-20">
          <SectionHeading
            eyebrow="Capacidades"
            title="Tudo o que uma operação de ciberdefesa precisa"
            description="Módulos integrados que cobrem o ciclo completo de deteção, investigação, resposta e supervisão."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <FeatureCard key={c.title} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="container py-20">
        <SectionHeading
          eyebrow="Sectores"
          title="Proteção de infraestrutura crítica nacional"
          description="Visibilidade por sector com índices de prontidão e exposição — dados de demonstração."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.slice(0, 6).map((s) => (
            <Card key={s.key} className="transition-colors hover:border-gold/40">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{s.name}</h3>
                  <SeverityBadge severity={s.criticality} />
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {s.description}
                </p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Prontidão</span>
                  <span className="font-semibold text-gold">
                    {s.readinessScore}/100
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/solutions">
              Ver todas as soluções <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Trust / governance */}
      <section className="border-y bg-card/30">
        <div className="container py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Governação & Confiança"
                title="Lawful por construção, auditável por defeito"
                description="Cada ação sensível passa por controlo de acesso, justificação e registo imutável."
              />
              <ul className="mt-6 space-y-3">
                {trustPoints.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-severity-low" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <DefensiveDisclaimer />
          </div>
        </div>
      </section>

      {/* Testimonials (demo) */}
      <section className="container py-20">
        <SectionHeading
          align="center"
          eyebrow="Demonstração"
          title="O que diriam os parceiros"
          description="Depoimentos ilustrativos — claramente marcados como DEMO."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.author}>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">“{t.quote}”</p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                  <span className="rounded-full border border-gold/30 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-gold">
                    Demo
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t">
        <div className="container py-16">
          <div className="relative overflow-hidden rounded-2xl border bg-primary/5 p-10 text-center">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Pronto para reforçar a resiliência nacional?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                Solicite uma demonstração guiada ou fale com a nossa equipa.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" variant="gold">
                  <Link href="/request-demo">
                    Pedir Demo <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">Contactar Equipa</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const capabilities = [
  { icon: ShieldAlert, title: "SOC Nacional", description: "Fluxo de alertas, triagem por severidade e visão de ativos por sector." },
  { icon: Crosshair, title: "Threat Intelligence", description: "Repositório de IOCs, perfis de atores, campanhas e pontuação de confiança." },
  { icon: FlaskConical, title: "Forense & Evidência", description: "Cadeia de custódia, verificação de hash e pacotes de exportação controlados." },
  { icon: Siren, title: "Resposta a Incidentes", description: "Gestão de casos, playbooks, SLAs e revisão pós-incidente." },
  { icon: Factory, title: "Infraestrutura Crítica", description: "Avaliação de controlos, mapas de dependência e mapas de calor de risco." },
  { icon: GraduationCap, title: "Formação & Sensibilização", description: "Percursos por papel, simulações de phishing e métricas de adoção." },
  { icon: Scale, title: "Supervisão & Governação", description: "Auditoria, aprovações de exportação sensível e controlos de privacidade." },
  { icon: BarChart3, title: "Centro Executivo", description: "Scorecards de postura, principais riscos e resumos prontos para impressão." },
  { icon: Lock, title: "Acesso por Papel", description: "Permissões e ênfase de navegação ajustadas a cada função operacional." },
];

const trustPoints = [
  "Controlo de acesso baseado em papéis (RBAC) com princípio do menor privilégio.",
  "Aprovações obrigatórias para exportações e relatórios sensíveis.",
  "Registo de auditoria imutável de todas as ações relevantes.",
  "Controlos de retenção, redação e privacidade alinhados com a lei.",
  "Separação clara entre presença pública e operações seguras.",
];

const testimonials = [
  { quote: "Uma visão única da postura nacional acelerou as nossas decisões de resposta.", author: "Coordenador Sectorial", role: "Programa fictício (DEMO)" },
  { quote: "A cadeia de custódia e as aprovações deram-nos a confiança legal de que precisávamos.", author: "Revisor de Supervisão", role: "Programa fictício (DEMO)" },
  { quote: "Os playbooks e SLAs reduziram o tempo de contenção de forma mensurável.", author: "Líder de CSIRT", role: "Programa fictício (DEMO)" },
];
