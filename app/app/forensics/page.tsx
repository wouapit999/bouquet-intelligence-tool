import { FlaskConical } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { evidence, caseFolders, malwareSamples } from "@/data/forensics";

export default function ForensicsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Forense & Evidência"
        description="Recolha, custódia e análise de evidência digital."
        icon={FlaskConical}
        actions={
          <Button variant="gold" size="sm">
            Recolher Evidência
          </Button>
        }
      />

      <Tabs defaultValue="evidence">
        <TabsList>
          <TabsTrigger value="evidence">Evidência ({evidence.length})</TabsTrigger>
          <TabsTrigger value="cases">Casos ({caseFolders.length})</TabsTrigger>
          <TabsTrigger value="malware">Amostras ({malwareSamples.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="evidence">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Registo de Evidência</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Rótulo</TableHead>
                    <TableHead>Caso</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Recolhido em</TableHead>
                    <TableHead>Selado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {evidence.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="text-xs font-mono">{e.id}</TableCell>
                      <TableCell className="text-sm">{e.label}</TableCell>
                      <TableCell className="text-sm text-primary hover:underline">
                        <a href="#">{e.caseId}</a>
                      </TableCell>
                      <TableCell className="text-xs">
                        <Badge variant="outline">{e.type}</Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(e.collectedAt).toLocaleDateString("pt-PT")}
                      </TableCell>
                      <TableCell>
                        <Badge variant={e.sealed ? "default" : "secondary"}>
                          {e.sealed ? "Selado" : "Aberto"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cases">
          <div className="grid gap-5 md:grid-cols-2">
            {caseFolders.map((c) => (
              <Card key={c.id}>
                <CardHeader>
                  <CardTitle className="text-base">{c.title}</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">{c.id}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Itens de evidência
                      </span>
                      <span className="text-sm font-medium">{c.items}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Responsável
                      </span>
                      <span className="text-sm">{c.lead}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Estado
                      </span>
                      <Badge
                        variant={c.status === "Aberto" ? "default" : "secondary"}
                      >
                        {c.status}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="malware">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Amostras de Malware</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ficheiro</TableHead>
                    <TableHead>Família</TableHead>
                    <TableHead>Caso</TableHead>
                    <TableHead>Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {malwareSamples.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell className="text-sm font-mono">{m.name}</TableCell>
                      <TableCell className="text-sm">{m.family}</TableCell>
                      <TableCell className="text-sm text-primary hover:underline">
                        <a href="#">{m.caseId}</a>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {m.status}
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
