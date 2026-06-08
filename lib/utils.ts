import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Severity } from "@/types";

/** Merge Tailwind classes with conflict resolution (shadcn convention). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Tailwind class fragments for severity-coloured badges/pills. */
export function severityClasses(severity: Severity): string {
  switch (severity) {
    case "critical":
      return "bg-severity-critical/15 text-severity-critical border-severity-critical/30";
    case "high":
      return "bg-severity-high/15 text-severity-high border-severity-high/30";
    case "medium":
      return "bg-severity-medium/15 text-severity-medium border-severity-medium/30";
    case "low":
      return "bg-severity-low/15 text-severity-low border-severity-low/30";
    default:
      return "bg-severity-info/15 text-severity-info border-severity-info/30";
  }
}

export function formatDate(iso: string, locale: "pt" | "en" = "pt"): string {
  try {
    return new Intl.DateTimeFormat(locale === "pt" ? "pt-PT" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatDateTime(iso: string, locale: "pt" | "en" = "pt"): string {
  try {
    return new Intl.DateTimeFormat(locale === "pt" ? "pt-PT" : "en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "agora";
  if (mins < 60) return `${mins} min`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h`;
  const days = Math.round(hours / 24);
  return `${days} d`;
}

export function titleCase(s: string): string {
  return s
    .split(/[-_\s]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
