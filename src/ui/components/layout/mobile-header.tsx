"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type * as React from "react";
import { cn } from "@/lib/utils";

interface MobileHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  backHref?: string;
  backLabel?: string;
  right?: React.ReactNode;
  className?: string;
}

export function MobileHeader({
  title,
  subtitle,
  showBack = false,
  backHref = "/",
  backLabel = "Voltar",
  right,
  className,
}: MobileHeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80",
        "safe-area-top",
        className,
      )}
    >
      {showBack && (
        <Link
          href={backHref}
          aria-label={backLabel}
          className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full transition-colors active:bg-accent touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </Link>
      )}

      <div className="flex-1 min-w-0">
        {title && <h1 className="truncate text-base font-semibold leading-tight">{title}</h1>}
        {subtitle && (
          <p className="truncate text-xs text-muted-foreground leading-tight">{subtitle}</p>
        )}
      </div>

      {right && <div className="flex items-center gap-2">{right}</div>}
    </header>
  );
}
