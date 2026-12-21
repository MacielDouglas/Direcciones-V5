"use client";

import {
  Calendar,
  ChevronRight,
  CreditCard,
  Home,
  LogOut,
  MapPin,
  Settings,
  User,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import * as React from "react";
import { MobileHeader } from "@/ui/components/layout/mobile-header";
import { MobileTabBar, type TabItem } from "@/ui/components/layout/mobile-tab-bar";
import { Avatar } from "@/ui/components/ui/avatar";
import { Card, CardContent } from "@/ui/components/ui/card";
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
  const { data: session, status } = useSession();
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
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <span className="sr-only">Carregando...</span>
      </output>
    );
  }

  if (!authorized) {
    return null;
  }

  return (
    <div className="flex min-h-dvh flex-col pb-20">
      <MobileHeader
        title="Direcciones"
        subtitle={organization?.name ?? "Congregação"}
        right={
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Avatar
              src={session?.user?.image}
              alt={`Foto de ${session?.user?.name ?? "usuário"}`}
              fallback={session?.user?.name?.[0] ?? "?"}
              className="h-9 w-9"
            />
          </div>
        }
      />

      <main className="flex-1 space-y-6 px-4 py-4">
        {/* Saudação */}
        <section aria-labelledby="greeting-heading">
          <h2 id="greeting-heading" className="sr-only">
            Saudação
          </h2>
          <Card className="border-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Avatar
                  src={session?.user?.image}
                  alt={`Foto de ${session?.user?.name ?? "usuário"}`}
                  fallback={session?.user?.name?.[0] ?? "?"}
                  className="h-14 w-14 border-2 border-primary/20"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-muted-foreground">Olá,</p>
                  <p className="truncate text-lg font-semibold">{session?.user?.name}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Resumo */}
        <section aria-labelledby="stats-heading">
          <h2 id="stats-heading" className="sr-only">
            Resumo
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <Card className="border-0 shadow-sm">
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10"
                    aria-hidden="true"
                  >
                    <MapPin className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      <span className="sr-only">{stats.addresses ?? 0} endereços</span>
                      <span aria-hidden="true">
                        {stats.addresses ?? (
                          <span className="inline-block h-6 w-8 animate-pulse rounded bg-muted" />
                        )}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">Endereços</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm">
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10"
                    aria-hidden="true"
                  >
                    <CreditCard className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      <span className="sr-only">{stats.cards ?? 0} tarjetas</span>
                      <span aria-hidden="true">
                        {stats.cards ?? (
                          <span className="inline-block h-6 w-8 animate-pulse rounded bg-muted" />
                        )}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">Tarjetas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Ações rápidas */}
        <section aria-labelledby="actions-heading">
          <h2 id="actions-heading" className="mb-3 text-sm font-medium text-muted-foreground">
            Ações rápidas
          </h2>
          <nav aria-label="Ações rápidas">
            <ul className="space-y-2">
              <li>
                <Link
                  href={`/${slug}/addresses/new`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all active:scale-[0.98]"
                  aria-label="Adicionar novo endereço"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10"
                    aria-hidden="true"
                  >
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <span className="flex-1 text-sm font-medium">Novo endereço</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href={`/${slug}/cards/new`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all active:scale-[0.98]"
                  aria-label="Adicionar nova tarjeta"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10"
                    aria-hidden="true"
                  >
                    <CreditCard className="h-5 w-5 text-emerald-500" />
                  </div>
                  <span className="flex-1 text-sm font-medium">Nova tarjeta</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href={`/${slug}/agenda/new`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all active:scale-[0.98]"
                  aria-label="Adicionar novo evento na agenda"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10"
                    aria-hidden="true"
                  >
                    <Calendar className="h-5 w-5 text-amber-500" />
                  </div>
                  <span className="flex-1 text-sm font-medium">Novo evento</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href={`/${slug}/settings`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all active:scale-[0.98]"
                  aria-label="Abrir configurações"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-500/10"
                    aria-hidden="true"
                  >
                    <Settings className="h-5 w-5 text-zinc-500" />
                  </div>
                  <span className="flex-1 text-sm font-medium">Configurações</span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>
        </section>

        {/* Sair */}
        <section aria-label="Sessão">
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-medium text-muted-foreground shadow-sm transition-all active:scale-[0.98]"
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
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <span className="sr-only">Carregando...</span>
        </output>
      }
    >
      <OrgContent />
    </React.Suspense>
  );
}
