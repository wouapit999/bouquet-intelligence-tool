import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { footerNav, siteConfig } from "@/config/site";
import { ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-card/40">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Plataforma lawful e defensiva de ciberdefesa, inteligência de
            ameaças, governação forense e resiliência nacional.
          </p>
          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-3.5 text-gold" />
            Uso estritamente defensivo, legal e auditável.
          </p>
        </div>

        <FooterColumn title="Plataforma" links={footerNav.platform} />
        <FooterColumn title="Empresa" links={footerNav.company} />
        <FooterColumn title="Legal" links={footerNav.legal} />
      </div>

      <div className="border-t">
        <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.org.legalName}. Todos os
            direitos reservados.
          </p>
          <p>
            Conteúdo e métricas:{" "}
            <span className="font-medium text-gold">DEMO / SAMPLE DATA ONLY</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { title: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
