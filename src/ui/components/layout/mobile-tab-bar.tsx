"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

interface MobileTabBarProps {
  items: TabItem[];
  className?: string;
}

export function MobileTabBar({ items, className }: MobileTabBarProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação principal"
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80",
        "safe-area-bottom",
        className,
      )}
    >
      <ul className="flex h-16 items-center justify-around px-2">
        {items.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 rounded-xl px-3 py-1.5 transition-all duration-200 min-w-[56px]",
                  "active:scale-95 touch-manipulation",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  className={cn("transition-transform", isActive && "scale-110")}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className={cn("text-[10px] font-medium", isActive && "font-semibold")}>
                  {item.label}
                </span>
                {isActive && <span className="sr-only">(página atual)</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
