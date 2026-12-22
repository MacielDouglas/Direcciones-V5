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
        "fixed bottom-0 left-0 right-0 z-50 border-t border-border/70 bg-background/95 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80",
        "safe-area-bottom",
        className,
      )}
    >
      <ul className="flex h-16 items-stretch justify-around px-1">
        {items.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-1 px-1 transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span aria-hidden="true" className="transition-transform duration-200">
                  {item.icon}
                </span>
                <span
                  className={cn("text-[11px] leading-none", isActive ? "font-bold" : "font-medium")}
                >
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
