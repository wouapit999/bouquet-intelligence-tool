import { ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SeverityBadge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { alerts, watchlists, analystActivity } from "@/data/soc";

export default function SOCPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="SOC Nacional"
        description="Fluxo de alertas em tempo real, triagem e escalonamento."
        icon={ShieldAlert}
      />

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label className="text-xs font-medium text-muted-foreground">
            Filtrar por regra
          </label>
          <Input
            type="text"
            placeholder="Pesquisar…"
            className="mt-1"
          />
        </div>
        <div className="flex-1">
          <label className="text-xs font-medium text-muted-foreground">
            Severidade
          </label>
          <Select className="mt-1">
            <option>Todas</option>
            <option>Crítico</option>
            <option>Alto</option>
            <option>Médio</option>
            <option>Baixo</option>
          </Select>
        </div>
        <div className="flex-1">
          <label className="text-xs font-medium text-muted-foreground">
            Status
          </label>
          <Select className="mt-1">
            <option>Todas</option>
            <option>Novo</option>
            <option>Em triagem</option>
            <option>Escalado</option>
            <option>Fechado</option>
          </Select>
        </div>
      </div>

      {/* Alert stream */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Fluxo de Alertas ({alerts.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hora</TableHead>
                <TableHead>Regra</TableHead>
                <TableHead>Sector</TableHead>
                <TableHead>Severidade</TableHead>
                <TableHead>Ativo</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((a) => (
                <TableRow key={a.id}>
                  <TableCell className="text-xs">
                    {new Date(a.time).toLocaleTimeString("pt-PT", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </TableCell>
                  <TableCell className="max-w-xs text-sm">{a.rule}</TableCell>
                  <TableCell className="text-sm capitalize">{a.sector}</TableCell>
                  <TableCell>
                    <SeverityBadge severity={a.severity} />
                  </TableCell>
                  <TableCell className="text-sm">{a.asset}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        a.status === "escalated"
                          ? "default"
                          : a.status === "closed"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {a.status === "escalated"
                        ? "Escalado"
                        : a.status === "triaging"
                          ? "Triagem"
                          : a.status === "closed"
                            ? "Fechado"
                            : "Novo"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Watchlists and analyst activity */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Watchlists */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Listas de Vigilância</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {watchlists.map((w) => (
                <div key={w.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="text-sm font-medium">{w.name}</p>
                    <p className="text-xs text-muted-foreground">{w.owner}</p>
                  </div>
                  <Badge variant="outline">{w.entries}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Analyst activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Atividade de Analistas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analystActivity.map((a) => (
                <div key={a.analyst} className="flex items-center justify-between rounded-lg border p-3">
                  <div>
                    <p className="text-sm font-medium">{a.analyst}</p>
                    <p className="text-xs text-muted-foreground">
                      {a.triaged} triados, {a.escalated} escalados
                    </p>
                  </div>
                  <Badge
                    variant={a.status === "online" ? "default" : "secondary"}
                  >
                    {a.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
