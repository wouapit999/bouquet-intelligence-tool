import { Settings } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { roleList } from "@/config/roles";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Administração"
        description="Configurações da plataforma e gestão de utilizadores."
        icon={Settings}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Organization */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Organização</CardTitle>
            <CardDescription>Detalhes da plataforma</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="org-name">Nome da Organização</Label>
              <Input
                id="org-name"
                type="text"
                defaultValue="Centro Nacional de Cibersegurança"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="org-email">E-mail de Contacto</Label>
              <Input
                id="org-email"
                type="email"
                defaultValue="security@bouquet-innovation.net"
                className="mt-1"
              />
            </div>
            <Button variant="outline" size="sm">Guardar Alterações</Button>
          </CardContent>
        </Card>

        {/* Localization */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Localização</CardTitle>
            <CardDescription>Idioma e fuso horário</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="lang">Idioma Padrão</Label>
              <Select id="lang" className="mt-1">
                <option>Português (PT)</option>
                <option>English (US)</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="tz">Fuso Horário</Label>
              <Select id="tz" className="mt-1">
                <option>Lusitano (UTC+0/+1)</option>
                <option>UTC</option>
              </Select>
            </div>
            <Button variant="outline" size="sm">Guardar Alterações</Button>
          </CardContent>
        </Card>

        {/* User roles */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Papéis de Utilizador</CardTitle>
            <CardDescription>Configuração de papéis disponíveis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {roleList.map((r) => (
                <div
                  key={r.key}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{r.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.description}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Editar</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
