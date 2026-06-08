"use client";

import * as React from "react";
import type { Locale, RoleKey } from "@/types";
import { defaultRole } from "@/config/roles";

type Theme = "light" | "dark";

interface AppState {
  theme: Theme;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (l: Locale) => void;
  role: RoleKey;
  setRole: (r: RoleKey) => void;
}

const AppContext = React.createContext<AppState | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<Theme>("dark");
  const [locale, setLocaleState] = React.useState<Locale>("pt");
  const [role, setRoleState] = React.useState<RoleKey>(defaultRole);

  // Hydrate persisted preferences on mount.
  React.useEffect(() => {
    const t = (localStorage.getItem("bit-theme") as Theme) || "dark";
    const l = (localStorage.getItem("bit-locale") as Locale) || "pt";
    const r = (localStorage.getItem("bit-role") as RoleKey) || defaultRole;
    setTheme(t);
    setLocaleState(l);
    setRoleState(r);
  }, []);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("bit-theme", theme);
  }, [theme]);

  const toggleTheme = React.useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    [],
  );

  const setLocale = React.useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("bit-locale", l);
  }, []);

  const setRole = React.useCallback((r: RoleKey) => {
    setRoleState(r);
    localStorage.setItem("bit-role", r);
  }, []);

  const value = React.useMemo(
    () => ({ theme, toggleTheme, locale, setLocale, role, setRole }),
    [theme, toggleTheme, locale, setLocale, role, setRole],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = React.useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within <Providers>");
  return ctx;
}
