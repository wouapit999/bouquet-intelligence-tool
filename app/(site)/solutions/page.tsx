import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/marketing";
import { sectors } from "@/data/sectors";
import { SeverityBadge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Soluções",
  description: "Soluções setoriais para cada crítica infraestrutura nacional.",
};

export default function SolutionsPage() {
  return (
    <div className="space-y-20 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Soluções"
          title="Defesa específica por sector"
          description="Cada infraestrutura crítica enfrenta ameaças únicas. Adaptamos a visibilidade e os playbooks a cada contexto."
        />
      </div>

      <div className="container grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {sectors.map((s) => (
          <Card key={s.key} className="flex flex-col transition-colors hover:border-gold/40">
            <CardContent className="flex-1 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {s.description}
                  </p>
                </div>
                <SeverityBadge severity={s.criticality} />
              </div>
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monitorizados</span>
                  <span className="font-medium">{s.monitoredAssets}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Incidentes</span>
                  <span className="font-medium">{s.openIncidents}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Prontidão</span>
                  <span className="font-medium text-gold">
                    {s.readinessScore}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="border-t">
        <div className="container py-12 text-center">
          <h2 className="text-2xl font-semibold">
            Aplicado em contextos reais
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Depoimentos e casos de uso fictícios para fins de demonstração. A plataforma é construída para escalabilidade em ambientes de nível nacional.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="gold" size="lg">
              <Link href="/request-demo">
                Pedir Demo <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/">Voltar para Home</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
