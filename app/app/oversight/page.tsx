import { Scale } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { auditLogs, approvals } from "@/data/governance";

export default function OversightPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Supervisão & Governação"
        description="Auditoria, aprovações e conformidade."
        icon={Scale}
      />

      <Tabs defaultValue="audit">
        <TabsList>
          <TabsTrigger value="audit">Auditoria</TabsTrigger>
          <TabsTrigger value="approvals">Aprovações ({approvals.filter(a => a.status === "pending").length})</TabsTrigger>
        </TabsList>

        <TabsContent value="audit">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Registo de Auditoria</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Hora</TableHead>
                    <TableHead>Ator</TableHead>
                    <TableHead>Papel</TableHead>
                    <TableHead>Ação</TableHead>
                    <TableHead>Alvo</TableHead>
                    <TableHead>Resultado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLogs.map((l) => (
                    <TableRow key={l.id}>
                      <TableCell className="text-xs">
                        {new Date(l.at).toLocaleTimeString("pt-PT")}
                      </TableCell>
                      <TableCell className="text-sm">{l.actor}</TableCell>
                      <TableCell className="text-xs">{l.role}</TableCell>
                      <TableCell className="text-sm">{l.action}</TableCell>
                      <TableCell className="text-xs font-mono">{l.target}</TableCell>
                      <TableCell>
                        <Badge variant={l.outcome === "success" ? "default" : l.outcome === "denied" ? "destructive" : "secondary"}>
                          {l.outcome}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approvals">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pedidos de Aprovação</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Solicitado por</TableHead>
                    <TableHead>Justificação</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvals.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="text-sm">{a.type.replace("-", " ")}</TableCell>
                      <TableCell className="text-sm">{a.requestedBy}</TableCell>
                      <TableCell className="max-w-xs text-sm text-muted-foreground">{a.justification}</TableCell>
                      <TableCell>
                        <Badge variant={a.status === "approved" ? "default" : a.status === "rejected" ? "destructive" : "secondary"}>
                          {a.status}
                        </Badge>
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
