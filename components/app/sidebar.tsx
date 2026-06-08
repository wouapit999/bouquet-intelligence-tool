"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { appNav, navGroups } from "@/config/nav";
import { roles } from "@/config/roles";
import { useApp } from "@/components/providers";
import { Logo } from "@/components/site/logo";

export function AppSidebar() {
  const pathname = usePathname();
  const { role } = useApp();
  const userRole = roles[role];

  const accessibleItems = appNav.filter((item) =>
    userRole.modules.includes(item.module),
  );

  return (
    <aside className="sticky top-0 h-screen w-64 overflow-y-auto border-r bg-card/40">
      <div className="space-y-1 p-5">
        <Logo href="/app/dashboard" compact />
        <p className="text-[11px] text-muted-foreground">
          Demo role: <span className="font-semibold">{userRole.name}</span>
        </p>
      </div>

      <div className="px-3 py-2">
        {navGroups.map((group) => {
          const groupItems = accessibleItems.filter(
            (i) => i.group === group.key,
          );
          if (groupItems.length === 0) return null;

          return (
            <div key={group.key}>
              <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {group.title}
              </p>
              <div className="space-y-1">
                {groupItems.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground",
                      )}
                    >
                      <Icon className="size-4 shrink-0" />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
