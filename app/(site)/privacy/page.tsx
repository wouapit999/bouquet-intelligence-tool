import { Metadata } from "next";
import { SectionHeading } from "@/components/site/marketing";

export const metadata: Metadata = { title: "Privacidade", description: "Política de privacidade." };

export default function PrivacyPage() {
  return (
    <div className="py-20">
      <div className="container max-w-3xl">
        <SectionHeading
          eyebrow="Privacidade"
          title="Política de Privacidade"
          description="Como tratamos e protegemos os seus dados."
        />

        <div className="prose prose-invert mt-10 space-y-6 text-sm text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground">1. Recolha de Dados</h2>
            <p>
              A Bouquet-Intelligence Tool recolhe apenas os dados necessários para operações defensivas de ciberdefesa, incluindo:
            </p>
            <ul className="mt-2 space-y-1 pl-4">
              <li>• Indicadores de Compromisso (IOCs)</li>
              <li>• Eventos de segurança agregados</li>
              <li>• Registos de auditoria operacional</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">
              2. Proteção de Dados Pessoais
            </h2>
            <p>
              Dados pessoais (nomes, e-mails de colaboradores) são encriptados e acedidos apenas sob controlo de acesso por papel. Não são partilhados com terceiros.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">
              3. Retenção
            </h2>
            <p>
              Os dados de segurança são retidos de acordo com as políticas nacionais de retenção, enquanto as evidências forenses são mantidas para a duração dos processos legais correspondentes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">
              4. Direitos do Utilizador
            </h2>
            <p>
              Sob a legislação de proteção de dados, os utilizadores têm direito a acesso, correção e apagamento, conforme aplicável às operações de ciberdefesa.
            </p>
          </section>

          <p className="mt-8 border-t pt-4 font-semibold text-gold">
            Última atualização: {new Date().toLocaleDateString("pt-PT")}
          </p>
        </div>
      </div>
    </div>
  );
}
