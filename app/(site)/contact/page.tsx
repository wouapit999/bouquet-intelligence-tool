import { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeading } from "@/components/site/marketing";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contacto", description: "Entre em contacto connosco." };

export default function ContactPage() {
  return (
    <div className="space-y-20 py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Contacto"
          title="Fale connosco"
          description="Contacte-nos com dúvidas, feedback ou para solicitar uma demonstração."
        />
      </div>

      <div className="container grid gap-10 lg:grid-cols-2">
        <form className="space-y-5 rounded-lg border bg-card/60 p-8">
          <div>
            <Label htmlFor="name" className="text-sm font-medium">
              Nome
            </Label>
            <Input id="name" type="text" placeholder="Seu nome" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="email" className="text-sm font-medium">
              E-mail
            </Label>
            <Input id="email" type="email" placeholder="seu@email.gov.mz" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="org" className="text-sm font-medium">
              Organização
            </Label>
            <Input id="org" type="text" placeholder="Seu ministério ou sector" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="msg" className="text-sm font-medium">
              Mensagem
            </Label>
            <Textarea id="msg" placeholder="Sua mensagem…" className="mt-2" rows={5} />
          </div>
          <Button type="submit" variant="gold" className="w-full">
            Enviar
          </Button>
        </form>

        <div className="space-y-6">
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <Mail className="mt-1 size-5 shrink-0 text-gold" />
              <div>
                <p className="font-semibold">E-mail</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {siteConfig.org.email}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <Phone className="mt-1 size-5 shrink-0 text-gold" />
              <div>
                <p className="font-semibold">Telefone</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Disponível sob pedido
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <MapPin className="mt-1 size-5 shrink-0 text-gold" />
              <div>
                <p className="font-semibold">Localização</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Moçambique
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
