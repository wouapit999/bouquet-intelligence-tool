import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  trend,
  delta,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string | number;
  hint?: string;
  trend?: "up" | "down" | "flat";
  delta?: number;
  icon?: React.ComponentType<{ className?: string }>;
  accent?: "primary" | "gold" | "critical";
}) {
  const TrendIcon =
    trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;
  const trendColor =
    trend === "up"
      ? "text-severity-low"
      : trend === "down"
        ? "text-severity-critical"
        : "text-muted-foreground";
  const accentColor =
    accent === "gold"
      ? "text-gold"
      : accent === "critical"
        ? "text-severity-critical"
        : "text-primary";

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          {Icon ? <Icon className={cn("size-4", accentColor)} /> : null}
        </div>
        <div className="mt-2 flex items-end gap-2">
          <span className="text-2xl font-semibold tracking-tight">{value}</span>
          {typeof delta === "number" ? (
            <span className={cn("mb-1 flex items-center text-xs", trendColor)}>
              <TrendIcon className="size-3.5" />
              {Math.abs(delta)}
              {hint?.includes("%") ? "" : ""}
            </span>
          ) : null}
        </div>
        {hint ? (
          <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
