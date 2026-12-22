"use client";

import {
  Building2,
  CreditCard,
  type LucideIcon,
  MapPin,
  ShieldCheck,
  Users,
  UserX,
} from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { useAuth } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { OrganizationsTab } from "@/ui/components/admin/organizations-tab";
import { TokensTab } from "@/ui/components/admin/tokens-tab";
import { UsersTab } from "@/ui/components/admin/users-tab";
import { UserMenu } from "@/ui/components/layout/user-menu";
import { Skeleton } from "@/ui/components/ui/skeleton";
import { ThemeToggle } from "@/ui/components/ui/theme-toggle";

interface Overview {
  organizations: number;
  users: number;
  addresses: number;
  cards: number;
  usersWithoutOrganization: number;
}

type TabKey = "organizations" | "users" | "tokens";

const TABS: { key: TabKey; label: string }[] = [
  { key: "organizations", label: "Organizações" },
  { key: "users", label: "Usuários" },
  { key: "tokens", label: "Tokens" },
];

const STAT_META: { key: keyof Overview; label: string; icon: LucideIcon }[] = [
  { key: "organizations", label: "Organizações", icon: Building2 },
  { key: "users", label: "Usuários", icon: Users },
  { key: "addresses", label: "Endereços", icon: MapPin },
  { key: "cards", label: "Tarjetas", icon: CreditCard },
  { key: "usersWithoutOrganization", label: "Sem organização", icon: UserX },
];

/**
 * Painel do super user: organizações, usuários e tokens.
 * A proteção de dados acontece nas rotas /api/admin/* (requireSuperUser).
 */
export default function AdminPage() {
  const { status } = useAuth();
  const router = useRouter();
  const [tab, setTab] = React.useState<TabKey>("organizations");
  const [overview, setOverview] = React.useState<Overview | null>(null);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  React.useEffect(() => {
    if (status !== "authenticated") return;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/admin/overview");
        if (res.status === 401 || res.status === 403) {
          // Não é super user → sai da administração
          router.replace("/");
          return;
        }
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (!cancelled) setOverview(data);
      } catch {
        if (!cancelled) setError("Erro ao carregar a administração");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [status, router]);

  if (status === "loading") {
    return (
      <output className="flex min-h-dvh items-center justify-center" aria-label="Carregando">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
        <span className="sr-only">Carregando...</span>
      </output>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto w-full max-w-[640px]">
        <header className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10"
              >
                <ShieldCheck className="h-4 w-4 text-primary" />
              </span>
              <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-display">
                Administração
              </h1>
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Visão geral de organizações, usuários e tokens.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <UserMenu />
          </div>
        </header>

        {error && (
          <p role="alert" className="mt-6 text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {STAT_META.map(({ key, label, icon: Icon }) => (
            <div key={label} className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-wide">{label}</span>
              </div>
              <div className="mt-1.5 text-2xl font-extrabold tracking-tight text-display">
                {overview ? overview[key] : <Skeleton className="mt-1 block h-7 w-12" />}
              </div>
            </div>
          ))}
        </div>

        <div
          role="tablist"
          aria-label="Seções da administração"
          className="mt-6 flex gap-1 rounded-full bg-muted p-1"
        >
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                "flex-1 rounded-full px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                tab === key
                  ? "bg-background text-foreground shadow-card"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-4">
          {tab === "organizations" && <OrganizationsTab />}
          {tab === "users" && <UsersTab />}
          {tab === "tokens" && <TokensTab />}
        </div>
      </div>
    </div>
  );
}
