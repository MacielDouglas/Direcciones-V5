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
        "sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border/70 bg-background/95 px-4 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80",
        "safe-area-top",
        className,
      )}
    >
      {showBack && (
        <Link
          href={backHref}
          aria-label={backLabel}
          className="-ml-1 flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </Link>
      )}

      <div className="min-w-0 flex-1">
        {title && (
          <h1 className="truncate text-base font-bold leading-tight tracking-tight text-display">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="mt-0.5 truncate text-xs text-muted-foreground leading-tight">{subtitle}</p>
        )}
      </div>

      {right && <div className="flex items-center gap-1.5">{right}</div>}
    </header>
  );
}
