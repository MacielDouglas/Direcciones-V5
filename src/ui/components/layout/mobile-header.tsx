"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  backHref?: string;
  right?: React.ReactNode;
  className?: string;
}

export function MobileHeader({
  title,
  subtitle,
  showBack = false,
  backHref = "/",
  right,
  className,
}: MobileHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80",
        "safe-area-top",
        className
      )}
    >
      {showBack && (
        <Link
          href={backHref}
          className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full transition-colors active:bg-accent touch-manipulation"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
      )}

      <div className="flex-1 min-w-0">
        {title && (
          <h1 className="truncate text-base font-semibold leading-tight">{title}</h1>
        )}
        {subtitle && (
          <p className="truncate text-xs text-muted-foreground leading-tight">{subtitle}</p>
        )}
      </div>

      {right && <div className="flex items-center gap-2">{right}</div>}
    </header>
  );
}
