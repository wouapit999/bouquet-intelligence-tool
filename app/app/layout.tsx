import { AppSidebar } from "@/components/app/sidebar";
import { DemoBanner } from "@/components/app/demo-banner";
import { ThemeToggle, LocaleToggle, RoleSwitcher } from "@/components/app/toggles";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { LogOut } from "lucide-react";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col">
        <DemoBanner />
        <header className="sticky top-4 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container-fluid flex h-14 items-center justify-between px-6">
            <h1 className="text-sm font-semibold text-muted-foreground">
              Demo Environment
            </h1>
            <div className="flex items-center gap-2">
              <RoleSwitcher />
              <LocaleToggle />
              <ThemeToggle />
              <Button asChild variant="ghost" size="icon" aria-label="Sair">
                <Link href="/">
                  <LogOut className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <div className="container-fluid p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
