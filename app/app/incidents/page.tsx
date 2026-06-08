import { Siren } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SeverityBadge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { incidents, playbooks } from "@/data/incidents";

export default function IncidentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Resposta a Incidentes"
        description="Gestão de casos, playbooks e SLAs."
        icon={Siren}
        actions={<Button variant="gold" size="sm">Novo Caso</Button>}
      />

      <Tabs defaultValue="incidents">
        <TabsList>
          <TabsTrigger value="incidents">
            Casos ({incidents.length})
          </TabsTrigger>
          <TabsTrigger value="playbooks">
            Playbooks ({playbooks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="incidents">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Incidentes em Aberto</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Título</TableHead>
                    <TableHead>Sector</TableHead>
                    <TableHead>Severidade</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Atribuído a</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {incidents.map((i) => (
                    <TableRow key={i.id}>
                      <TableCell className="text-xs font-mono">{i.id}</TableCell>
                      <TableCell className="max-w-xs text-sm">{i.title}</TableCell>
                      <TableCell className="text-sm capitalize">{i.sector}</TableCell>
                      <TableCell>
                        <SeverityBadge severity={i.severity} />
                      </TableCell>
                      <TableCell className="text-xs capitalize">
                        {i.category.replace("-", " ")}
                      </TableCell>
                      <TableCell>
                        <Badge variant={i.status === "resolved" ? "secondary" : "default"}>
                          {i.status === "new"
                            ? "Novo"
                            : i.status === "triage"
                              ? "Triagem"
                              : i.status === "investigating"
                                ? "Investigação"
                                : i.status === "contained"
                                  ? "Contido"
                                  : "Resolvido"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{i.assignee}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="playbooks">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {playbooks.map((p) => (
              <Card key={p.key}>
                <CardHeader>
                  <CardTitle className="text-base">{p.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <p className="text-muted-foreground">Responsável</p>
                    <p className="font-medium">{p.owner}</p>
                  </div>
                  <div className="text-sm">
                    <p className="text-muted-foreground">Passos</p>
                    <p className="font-medium">{p.steps}</p>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Abrir Playbook
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
