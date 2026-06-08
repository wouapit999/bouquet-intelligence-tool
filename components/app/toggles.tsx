"use client";

import { Moon, Sun, Languages } from "lucide-react";
import { useApp } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { roleList } from "@/config/roles";

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp();
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Alternar tema"
    >
      {theme === "dark" ? (
        <Sun className="size-4" />
      ) : (
        <Moon className="size-4" />
      )}
    </Button>
  );
}

export function LocaleToggle() {
  const { locale, setLocale } = useApp();
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
      aria-label="Mudar idioma"
      className="gap-1.5"
    >
      <Languages className="size-4" />
      <span className="text-xs font-semibold uppercase">{locale}</span>
    </Button>
  );
}

/** Demo role switcher — changes navigation emphasis and permissions. */
export function RoleSwitcher() {
  const { role, setRole } = useApp();
  return (
    <Select
      value={role}
      onChange={(e) => setRole(e.target.value as typeof role)}
      aria-label="Papel de demonstração"
      className="h-8 w-[210px] text-xs"
    >
      {roleList.map((r) => (
        <option key={r.key} value={r.key}>
          {r.name}
        </option>
      ))}
    </Select>
  );
}
