import { Metadata } from "next";
import { SectionHeading } from "@/components/site/marketing";

export const metadata: Metadata = { title: "Termos de Uso", description: "Termos de uso." };

export default function TermsPage() {
  return (
    <div className="py-20">
      <div className="container max-w-3xl">
        <SectionHeading
          eyebrow="Termos"
          title="Termos de Uso"
          description="Condições de uso da plataforma Bouquet-Intelligence Tool."
        />

        <div className="prose prose-invert mt-10 space-y-6 text-sm text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground">
              1. Aceitação dos Termos
            </h2>
            <p>
              Ao aceder e utilizar a Bouquet-Intelligence Tool, concorda com
              estes termos e com todas as leis e regulamentos aplicáveis.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">
              2. Uso Lawful Apenas
            </h2>
            <p>
              A plataforma é concebida exclusivamente para operações defensivas, lawful de ciberdefesa. Qualquer utilização ofensiva, ilícita ou não autorizada é estritamente proibida.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">
              3. Acesso Autorizado
            </h2>
            <p>
              Apenas utilizadores devidamente autenticados e autorizados podem aceder à plataforma. Você é responsável por manter a confidencialidade das suas credenciais.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">
              4. Propriedade Intelectual
            </h2>
            <p>
              O código e a documentação são fornecidos sob a licença Apache 2.0, permitindo uso, modificação e distribuição sob os termos dessa licença.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground">
              5. Isenção de Responsabilidade
            </h2>
            <p>
              A plataforma é fornecida &quot;tal como está&quot;. Não garantimos a disponibilidade contínua, nem somos responsáveis por perda de dados ou danos indiretos.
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
