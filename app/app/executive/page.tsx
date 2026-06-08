import { BarChart3, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/app/stat-card";
import { TrendArea, MaturityRadar } from "@/components/app/charts";
import { SeverityBadge } from "@/components/ui/badge";
import {
  executiveMetrics,
  incidentTrend,
  sectorMaturity,
  topRisks,
} from "@/data/executive";

export default function ExecutivePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Centro Executivo"
        description="Resumos de postura, principais riscos e tendências nacionais."
        icon={BarChart3}
      />

      {/* Key metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {executiveMetrics.map((m) => (
          <StatCard
            key={m.id}
            label={m.label}
            value={`${m.value}${m.unit}`}
            trend={m.trend}
            delta={m.delta}
            hint={m.period}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Tendência de Incidentes Abertos</CardTitle>
          </CardHeader>
          <CardContent>
            <TrendArea data={incidentTrend} height={240} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Maturidade por Sector</CardTitle>
          </CardHeader>
          <CardContent>
            <MaturityRadar data={sectorMaturity} />
          </CardContent>
        </Card>
      </div>

      {/* Top risks */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Principais Riscos Nacionais</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topRisks.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">{r.title}</p>
                </div>
                <div className="flex items-center gap-2">
                  <SeverityBadge severity={r.level} />
                  {r.trend === "up" && (
                    <TrendingUp className="size-4 text-severity-critical" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
