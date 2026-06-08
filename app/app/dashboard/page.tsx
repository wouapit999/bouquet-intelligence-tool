import { AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { StatCard } from "@/components/app/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendArea, SeverityDonut } from "@/components/app/charts";
import { SeverityBadge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { incidents } from "@/data/incidents";
import { alerts } from "@/data/soc";
import { incidentTrend, severityDistribution } from "@/data/executive";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Painel de Controlo"
        description="Visão geral da postura nacional e alertas prioritários."
        icon={AlertCircle}
        actions={
          <Button asChild variant="outline" size="sm">
            <Link href="/app/soc">Ir para SOC</Link>
          </Button>
        }
      />

      {/* Top metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Prontidão Nacional"
          value="73"
          hint="vs. 69 no trimestre anterior"
          trend="up"
          delta={4}
          accent="gold"
        />
        <StatCard
          label="Incidentes Abertos"
          value="24"
          hint="7 críticos, 9 altos"
          trend="down"
          delta={6}
        />
        <StatCard
          label="IOCs em circulação"
          value="261"
          hint="Nas últimas 6 semanas"
          trend="up"
          delta={45}
          accent="critical"
        />
        <StatCard
          label="Tempo de Contenção"
          value="92 min"
          hint="Mediana nacional"
          trend="down"
          delta={18}
        />
      </div>

      {/* Charts grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Incident trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Tendência de Incidentes</CardTitle>
          </CardHeader>
          <CardContent>
            <TrendArea data={incidentTrend} height={240} />
          </CardContent>
        </Card>

        {/* Severity distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Distribuição por Severidade</CardTitle>
          </CardHeader>
          <CardContent>
            <SeverityDonut data={severityDistribution} />
          </CardContent>
        </Card>
      </div>

      {/* Recent alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Alertas Prioritários (Top 5)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hora</TableHead>
                <TableHead>Regra</TableHead>
                <TableHead>Sector</TableHead>
                <TableHead>Severidade</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.slice(0, 5).map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="text-xs">
                    {new Date(a.time).toLocaleTimeString("pt-PT", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </TableCell>
                  <TableCell className="text-sm">{a.rule}</TableCell>
                  <TableCell className="text-sm capitalize">{a.sector}</TableCell>
                  <TableCell>
                    <SeverityBadge severity={a.severity} />
                  </TableCell>
                  <TableCell className="text-xs capitalize text-muted-foreground">
                    {a.status}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4">
            <Button asChild variant="outline" size="sm">
              <Link href="/app/soc">Ver Todos os Alertas</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Open incidents */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Incidentes Abertos (Top 5)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Sector</TableHead>
                <TableHead>Severidade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Atribuído a</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incidents.slice(0, 5).map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="text-xs font-mono">{i.id}</TableCell>
                  <TableCell className="max-w-sm text-sm">{i.title}</TableCell>
                  <TableCell className="text-sm capitalize">{i.sector}</TableCell>
                  <TableCell>
                    <SeverityBadge severity={i.severity} />
                  </TableCell>
                  <TableCell className="text-xs capitalize text-muted-foreground">
                    {i.status}
                  </TableCell>
                  <TableCell className="text-sm">{i.assignee}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4">
            <Button asChild variant="outline" size="sm">
              <Link href="/app/incidents">Gerir Incidentes</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
