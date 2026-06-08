import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/marketing";

export const metadata: Metadata = { title: "Sobre", description: "Sobre o Bouquet-Intelligence Tool." };

export default function AboutPage() {
  return (
    <div className="space-y-20 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Sobre"
          title="Construído para resiliência nacional"
          description="Uma plataforma de código aberto, lawful e defensiva para ciberdefesa coordenada."
        />
      </div>

      <div className="container grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">Missão</h2>
          <p className="mt-3 text-muted-foreground">
            Consolidar capacidades de ciberdefesa nacionais — deteção, investigação, resposta e supervisão — numa plataforma segura, auditável e pronta para escrutínio de nível governamental.
          </p>
          <p className="mt-4 text-muted-foreground">
            Enfatizamos operações <strong>lawful</strong>, <strong>defensivas</strong> e <strong>auditáveis</strong> em cada passo. Sem capacidades ofensivas. Sem vigilância encoberta. Apenas resiliência.
          </p>
        </div>
        <div className="rounded-lg border bg-card/60 p-8 text-center text-muted-foreground">
          Plataforma de demonstração — DEMO / SAMPLE DATA ONLY
        </div>
      </div>

      <div className="border-y bg-card/30">
        <div className="container py-20">
          <SectionHeading
            align="center"
            title="Equipa"
            description="Construído por especialistas em ciberdefesa e governação."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {team.map((m) => (
              <Card key={m.name}>
                <CardContent className="p-6 text-center">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-2xl">
                    {m.initials}
                  </div>
                  <h3 className="mt-3 font-semibold">{m.name}</h3>
                  <p className="text-xs text-muted-foreground">{m.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const team = [
  { name: "Anabela Cossa", role: "SOC Operations", initials: "🛡️" },
  { name: "Hélder Matsinhe", role: "Threat Intelligence", initials: "🎯" },
  { name: "Salomé Nhampossa", role: "Legal & Oversight", initials: "⚖️" },
];
