import { Crosshair } from "lucide-react";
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
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Link from "next/link";
import { iocs, threatActors, campaigns } from "@/data/threat-intel";

export default function ThreatIntelPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Threat Intelligence Workbench"
        description="IOCs, atores, campanhas e inteligência coordenada."
        icon={Crosshair}
      />

      <Tabs defaultValue="iocs">
        <TabsList>
          <TabsTrigger value="iocs">IOCs ({iocs.length})</TabsTrigger>
          <TabsTrigger value="actors">Atores ({threatActors.length})</TabsTrigger>
          <TabsTrigger value="campaigns">Campanhas ({campaigns.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="iocs">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Indicadores de Compromisso</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Valor</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Confiança</TableHead>
                    <TableHead>Severidade</TableHead>
                    <TableHead>Ator Ligado</TableHead>
                    <TableHead>Última Vista</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {iocs.map((ioc) => (
                    <TableRow key={ioc.id}>
                      <TableCell className="max-w-xs text-sm font-mono">{ioc.value}</TableCell>
                      <TableCell className="text-xs">
                        <Badge variant="secondary">{ioc.type}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{ioc.confidence}%</TableCell>
                      <TableCell>
                        <SeverityBadge severity={ioc.severity} />
                      </TableCell>
                      <TableCell className="text-sm">
                        {ioc.linkedActor ? (
                          <Link
                            href="#"
                            className="text-primary hover:underline"
                          >
                            {ioc.linkedActor}
                          </Link>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(ioc.lastSeen).toLocaleDateString("pt-PT")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="actors">
          <div className="grid gap-5 md:grid-cols-2">
            {threatActors.map((a) => (
              <Card key={a.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{a.name}</CardTitle>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {a.aliases.join(", ")}
                      </p>
                    </div>
                    <Badge variant={a.active ? "default" : "secondary"}>
                      {a.active ? "Ativo" : "Inativo"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{a.summary}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="font-medium">Sofisticação</p>
                      <p className="text-muted-foreground capitalize">
                        {a.sophistication}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">Motivação</p>
                      <p className="text-muted-foreground capitalize">
                        {a.motivation}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="campaigns">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Campanhas Rastreadas</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Ator</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Sectores</TableHead>
                    <TableHead>IOCs</TableHead>
                    <TableHead>Confiança</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {campaigns.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="text-sm font-medium">
                        {c.name}
                      </TableCell>
                      <TableCell className="text-sm">{c.actor}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            c.status === "active"
                              ? "default"
                              : c.status === "dormant"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {c.status === "active"
                            ? "Ativa"
                            : c.status === "dormant"
                              ? "Dormente"
                              : "Monitorização"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs">
                        {c.affectedSectors.join(", ")}
                      </TableCell>
                      <TableCell className="text-sm">{c.iocCount}</TableCell>
                      <TableCell className="text-sm font-medium">
                        {c.confidence}%
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
