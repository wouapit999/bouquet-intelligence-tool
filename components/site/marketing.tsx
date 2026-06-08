import * as React from "react";
import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gold">
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <Card className="h-full transition-colors hover:border-gold/40">
      <CardContent className="p-6">
        <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5" />
        </span>
        <h3 className="mt-4 font-semibold">{title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export function StatTile({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-lg border bg-card/60 p-5 text-center">
      <div className="text-2xl font-semibold tracking-tight text-gold sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

/** Lawful/defensive-use disclaimer used across marketing pages. */
export function DefensiveDisclaimer({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-lg border border-gold/30 bg-gold/5 p-4",
        className,
      )}
    >
      <ShieldAlert className="mt-0.5 size-5 shrink-0 text-gold" />
      <p className="text-sm text-muted-foreground">
        <span className="font-medium text-foreground">
          Aviso de uso defensivo.
        </span>{" "}
        Esta plataforma destina-se exclusivamente a operações lawful e
        defensivas — defesa cibernética, inteligência de ameaças, governação
        forense, resposta a incidentes, proteção de infraestrutura crítica,
        formação e supervisão. Não inclui capacidades ofensivas, interceção
        ilícita, vigilância encoberta ou exploração armada.
      </p>
    </div>
  );
}
