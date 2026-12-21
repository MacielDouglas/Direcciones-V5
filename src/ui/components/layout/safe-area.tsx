"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SafeAreaProps {
  children: React.ReactNode;
  position?: "top" | "bottom" | "both";
  className?: string;
}

export function SafeArea({ children, position = "both", className }: SafeAreaProps) {
  const classes = cn(
    position === "top" && "pt-[env(safe-area-inset-top)]",
    position === "bottom" && "pb-[env(safe-area-inset-bottom)]",
    position === "both" && "pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]",
    className,
  );

  return <div className={classes}>{children}</div>;
}

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
  className?: string;
  threshold?: number;
}

export function PullToRefresh({
  onRefresh,
  children,
  className,
  threshold = 80,
}: PullToRefreshProps) {
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [pullDistance, setPullDistance] = React.useState(0);
  const startY = React.useRef(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (containerRef.current?.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (containerRef.current?.scrollTop !== 0 || isRefreshing) return;

    const currentY = e.touches[0].clientY;
    const distance = currentY - startY.current;

    if (distance > 0) {
      setPullDistance(Math.min(distance * 0.5, threshold * 1.5));
    }
  };

  const handleTouchEnd = async () => {
    if (pullDistance >= threshold && !isRefreshing) {
      setIsRefreshing(true);
      try {
        await onRefresh();
      } finally {
        setIsRefreshing(false);
      }
    }
    setPullDistance(0);
  };

  return (
    <div
      ref={containerRef}
      className={cn("overflow-y-auto", className)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {pullDistance > 0 && (
        <div
          className="flex items-center justify-center overflow-hidden transition-all"
          style={{ height: pullDistance }}
        >
          <div
            className={cn(
              "h-6 w-6 rounded-full border-2 border-primary border-t-transparent",
              isRefreshing && "animate-spin",
            )}
          />
        </div>
      )}
      {children}
    </div>
  );
}
