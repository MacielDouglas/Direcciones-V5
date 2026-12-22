"use client";

import { Calendar, CreditCard, Home, LogOut, MapPin, Search, Settings, User } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as React from "react";
import { authClient, useAuth } from "@/lib/auth-client";
import { MobileHeader } from "@/ui/components/layout/mobile-header";
import { MobileTabBar, type TabItem } from "@/ui/components/layout/mobile-tab-bar";
import { Avatar } from "@/ui/components/ui/avatar";
import { ThemeToggle } from "@/ui/components/ui/theme-toggle";

interface Organization {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
}

interface Stats {
  addresses: number | null;
  cards: number | null;
}

function OrgContent() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const { session, status } = useAuth();
  const router = useRouter();
  const [organization, setOrganization] = React.useState<Organization | null>(null);
  const [stats, setStats] = React.useState<Stats>({ addresses: null, cards: null });
  const [loading, setLoading] = React.useState(true);
  const [authorized, setAuthorized] = React.useState(false);

  const tabs: TabItem[] = [
    { href: `/${slug}`, label: "Início", icon: <Home className="h-5 w-5" aria-hidden="true" /> },
    {
      href: `/${slug}/addresses`,
      label: "Endereços",
      icon: <MapPin className="h-5 w-5" aria-hidden="true" />,
    },
    {
      href: `/${slug}/cards`,
      label: "Tarjetas",
      icon: <CreditCard className="h-5 w-5" aria-hidden="true" />,
    },
    {
      href: `/${slug}/agenda`,
      label: "Agenda",
      icon: <Calendar className="h-5 w-5" aria-hidden="true" />,
    },
    {
      href: `/${slug}/profile`,
      label: "Perfil",
      icon: <User className="h-5 w-5" aria-hidden="true" />,
    },
  ];

  const quickActions = [
    {
      href: `/${slug}/addresses/new`,
      label: "Novo endereço",
      icon: <MapPin className="h-5 w-5" aria-hidden="true" />,
    },
    {
      href: `/${slug}/cards/new`,
      label: "Nova tarjeta",
      icon: <CreditCard className="h-5 w-5" aria-hidden="true" />,
    },
    {
      href: `/${slug}/agenda/new`,
      label: "Novo evento",
      icon: <Calendar className="h-5 w-5" aria-hidden="true" />,
    },
    {
      href: `/${slug}/settings`,
      label: "Configurações",
      icon: <Settings className="h-5 w-5" aria-hidden="true" />,
    },
  ];

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  React.useEffect(() => {
    if (status !== "authenticated" || authorized) return;

    async function verifyAccess() {
      try {
        const orgRes = await fetch("/api/organizations/current");
        if (!orgRes.ok) {
          router.push("/welcome");
          return;
        }

        const orgData = await orgRes.json();
        if (!orgData.organization || orgData.organization.slug !== slug) {
          router.push("/welcome");
          return;
        }

        setOrganization(orgData.organization);
        setAuthorized(true);

        const [countRes, cardRes] = await Promise.all([
          fetch("/api/addresses/count"),
          fetch("/api/cards/count"),
        ]);

        if (countRes.ok) {
          const countData = await countRes.json();
          setStats((prev) => ({ ...prev, addresses: countData.count }));
        }

        if (cardRes.ok) {
          const cardData = await cardRes.json();
          setStats((prev) => ({ ...prev, cards: cardData.count }));
        }
      } catch {
        router.push("/welcome");
      } finally {
        setLoading(false);
      }
    }

    verifyAccess();
  }, [status, slug, authorized, router]);

  if (status === "loading" || loading) {
    return (
      <output className="flex min-h-dvh items-center justify-center" aria-label="Carregando">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
        <span className="sr-only">Carregando...</span>
      </output>
    );
  }

  if (!authorized) {
    return null;
  }

  const firstName = session?.user?.name?.split(" ")[0] ?? "";

  return (
    <div className="flex min-h-dvh flex-col pb-20">
      <MobileHeader
        title="Direcciones"
        subtitle={organization?.name ?? "Congregação"}
        right={
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Avatar
              src={session?.user?.image}
              alt={`Foto de ${session?.user?.name ?? "usuário"}`}
              fallback={session?.user?.name?.[0] ?? "?"}
              className="h-8 w-8"
            />
          </div>
        }
      />

      <main className="flex-1 px-4 pt-6">
        {/* Saudação */}
        <section aria-labelledby="greeting-heading">
          <h2 id="greeting-heading" className="sr-only">
            Saudação
          </h2>
          <p className="text-sm text-muted-foreground">Olá,</p>
          <p className="mt-0.5 text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-display">
            {firstName || "Bem-vindo"}
          </p>
        </section>

        {/* Busca (atalho para endereços) */}
        <section aria-label="Busca">
          <Link
            href={`/${slug}/addresses`}
            className="mt-4 flex h-12 items-center gap-3 rounded-full border border-border/70 bg-card px-4 shadow-pill transition-shadow hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Buscar endereços"
          >
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className="text-[15px] text-muted-foreground">Buscar endereços</span>
          </Link>
        </section>

        {/* Resumo */}
        <section aria-labelledby="stats-heading" className="mt-5">
          <h2 id="stats-heading" className="sr-only">
            Resumo
          </h2>
          <div className="grid grid-cols-2 divide-x divide-border/70 rounded-xl border border-border/70 bg-card shadow-card">
            <div className="px-4 py-4">
              <p className="text-[28px] font-extrabold leading-none tracking-tight tabular-nums">
                <span className="sr-only">{stats.addresses ?? 0} endereços</span>
                <span aria-hidden="true">
                  {stats.addresses ?? (
                    <span className="inline-block h-7 w-8 animate-pulse rounded bg-muted" />
                  )}
                </span>
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground">Endereços</p>
            </div>
            <div className="px-4 py-4">
              <p className="text-[28px] font-extrabold leading-none tracking-tight tabular-nums">
                <span className="sr-only">{stats.cards ?? 0} tarjetas</span>
                <span aria-hidden="true">
                  {stats.cards ?? (
                    <span className="inline-block h-7 w-8 animate-pulse rounded bg-muted" />
                  )}
                </span>
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground">Tarjetas</p>
            </div>
          </div>
        </section>

        {/* Ações rápidas */}
        <section aria-labelledby="actions-heading" className="mt-6">
          <h2 id="actions-heading" className="mb-3 text-[13px] font-semibold text-muted-foreground">
            Ações rápidas
          </h2>
          <nav aria-label="Ações rápidas">
            <ul className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <li key={action.href}>
                  <Link
                    href={action.href}
                    className="flex h-full flex-col items-start gap-6 rounded-xl bg-muted p-4 transition-colors hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <span className="text-foreground">{action.icon}</span>
                    <span className="text-sm font-semibold leading-tight">{action.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        {/* Sair */}
        <section aria-label="Sessão" className="mt-8">
          <button
            type="button"
            onClick={() => {
              void authClient.signOut({
                fetchOptions: { onSuccess: () => router.replace("/login") },
              });
            }}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border text-sm font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sair da conta
          </button>
        </section>
      </main>

      <MobileTabBar items={tabs} />
    </div>
  );
}

export default function OrgPage() {
  return (
    <React.Suspense
      fallback={
        <output className="flex min-h-dvh items-center justify-center" aria-label="Carregando">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
          <span className="sr-only">Carregando...</span>
        </output>
      }
    >
      <OrgContent />
    </React.Suspense>
  );
}
