import { Factory } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SeverityBadge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/separator";
import { sectors } from "@/data/sectors";
import { controls, dependencies, disruptions } from "@/data/controls";

export default function CriticalInfrastructurePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Infraestrutura Crítica"
        description="Avaliação de controlos, dependências e risco sectorial."
        icon={Factory}
      />

      {/* Sector scorecards */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Postura Sectorial</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s) => (
            <Card key={s.key}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-base">{s.name}</CardTitle>
                  <SeverityBadge severity={s.criticality} />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span>Prontidão</span>
                    <span className="font-medium text-gold">{s.readinessScore}%</span>
                  </div>
                  <Progress value={s.readinessScore} />
                </div>
                <div className="text-xs text-muted-foreground">
                  <p>{s.monitoredAssets} ativos monitorizados</p>
                  <p>{s.openIncidents} incidentes abertos</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Controls assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Controlos por Sector</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {controls.slice(0, 5).map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex-1">
                  <p className="text-sm font-medium">{c.control}</p>
                  <p className="text-xs text-muted-foreground">{c.sector} • {c.framework}</p>
                </div>
                <div className="text-right">
                  <Progress value={c.score} indicatorClassName={
                    c.score >= 75 ? "bg-severity-low" : c.score >= 50 ? "bg-severity-medium" : "bg-severity-high"
                  } />
                  <p className="mt-1 text-xs font-medium">{c.score}%</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dependencies and disruptions */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dependências Críticas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {dependencies.map((d, i) => (
                <div key={i} className="text-sm">
                  <p className="font-medium">{d.from} ← {d.to}</p>
                  <p className="text-xs text-muted-foreground">{d.note}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Histórico de Disrupções</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {disruptions.map((d) => (
                <div key={d.id} className="text-sm">
                  <p className="font-medium">{d.service}</p>
                  <p className="text-xs text-muted-foreground">{d.duration} • {d.date}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
