import { Info } from "lucide-react";

/** Persistent reminder that all figures are synthetic. Shown app-wide. */
export function DemoBanner() {
  return (
    <div className="flex items-center gap-2 border-b border-gold/30 bg-gold/10 px-4 py-1.5 text-xs text-gold">
      <Info className="size-3.5 shrink-0" />
      <span className="font-medium">
        AMBIENTE DE DEMONSTRAÇÃO — todos os dados são SAMPLE / DEMO DATA ONLY e
        referem-se a um programa nacional fictício.
      </span>
    </div>
  );
}
