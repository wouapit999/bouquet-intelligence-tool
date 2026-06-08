import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { SectionHeading } from "@/components/site/marketing";

export const metadata: Metadata = {
  title: "Pedir Demo",
  description: "Solicite uma demonstração personalizada.",
};

export default function RequestDemoPage() {
  return (
    <div className="space-y-20 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Demo"
          title="Pedir Uma Demonstração"
          description="Receba um walkthrough personalizado da plataforma Bouquet-Intelligence Tool."
        />
      </div>

      <div className="container grid gap-10 lg:grid-cols-3">
        <form className="rounded-lg border bg-card/60 p-8 lg:col-span-2">
          <h2 className="text-lg font-semibold">Seu Detalhe</h2>
          <div className="mt-5 space-y-5">
            <div>
              <Label htmlFor="fname">Nome Completo</Label>
              <Input id="fname" placeholder="Seu nome" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="email">E-mail Oficial</Label>
              <Input id="email" type="email" placeholder="seu@org.gov.mz" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="org">Organização</Label>
              <Input id="org" placeholder="Ministério ou Sector" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="sector">Sector Principal</Label>
              <Select id="sector" className="mt-2">
                <option>Governo</option>
                <option>Telecomunicações</option>
                <option>Energia</option>
                <option>Finanças</option>
                <option>Água</option>
                <option>Saúde</option>
                <option>Transportes</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="interest">Área de Interesse Principal</Label>
              <Select id="interest" className="mt-2">
                <option>SOC Nacional</option>
                <option>Threat Intelligence</option>
                <option>Forense Digital</option>
                <option>Resposta a Incidentes</option>
                <option>Infraestrutura Crítica</option>
                <option>Formação & Sensibilização</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="msg">Mensagem Adicional</Label>
              <Textarea
                id="msg"
                placeholder="Conte-nos mais sobre as suas necessidades…"
                className="mt-2"
                rows={4}
              />
            </div>
          </div>
          <Button type="submit" variant="gold" className="mt-6 w-full">
            Solicitar Demo <ArrowRight className="size-4" />
          </Button>
          <p className="mt-3 text-xs text-muted-foreground text-center">
            Responderemos em 24 horas comerciais.
          </p>
        </form>

        <div className="space-y-6">
          <div className="rounded-lg border bg-card/60 p-6">
            <p className="font-semibold">O que esperar</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>✓ Tour guiado (30 min)</li>
              <li>✓ Walkthrough de dados de demo</li>
              <li>✓ Discussão de casos de uso</li>
              <li>✓ Q&A com a equipa</li>
            </ul>
          </div>
          <div className="rounded-lg border bg-card/60 p-6">
            <p className="font-semibold">Próximos passos</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Após a demo, podemos:
            </p>
            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
              <li>• Discutir integração com seus sistemas</li>
              <li>• Analisar percurso de implementação</li>
              <li>• Preparar proposta personalizada</li>
            </ul>
          </div>
          <Button asChild variant="outline" className="w-full">
            <Link href="/contact">Contacto Alternativo</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
