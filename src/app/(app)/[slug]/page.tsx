"use client";

import { Bell, Calendar, CreditCard, Home, LogOut, MapPin, Settings, User } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import * as React from "react";
import { MobileHeader } from "@/ui/components/layout/mobile-header";
import { MobileTabBar, type TabItem } from "@/ui/components/layout/mobile-tab-bar";
import { Avatar } from "@/ui/components/ui/avatar";
import { Button } from "@/ui/components/ui/button";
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
    { href: `/${slug}`, label: "Início", icon: <Home className="h-5 w-5" /> },
    { href: `/${slug}/addresses`, label: "Endereços", icon: <MapPin className="h-5 w-5" /> },
    { href: `/${slug}/cards`, label: "Tarjetas", icon: <CreditCard className="h-5 w-5" /> },
    { href: `/${slug}/agenda`, label: "Agenda", icon: <Calendar className="h-5 w-5" /> },
    { href: `/${slug}/profile`, label: "Perfil", icon: <User className="h-5 w-5" /> },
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
      <div className="flex min-h-dvh items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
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
            <button
              type="button"
              aria-label="Notificações"
              className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-accent"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
            </button>
            <ThemeToggle />
            <Avatar
              src={session?.user?.image}
              alt={session?.user?.name ?? ""}
              fallback={session?.user?.name?.[0] ?? "?"}
              className="h-9 w-9"
            />
          </div>
        }
      />

      <main className="flex-1 space-y-6 px-4 py-4">
        <Card className="border-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <Avatar
                src={session?.user?.image}
                alt={session?.user?.name ?? ""}
                fallback={session?.user?.name?.[0] ?? "?"}
                className="h-14 w-14 border-2 border-primary/20"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted-foreground">Olá,</p>
                <h2 className="truncate text-lg font-semibold">{session?.user?.name}</h2>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
                  <MapPin className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {stats.addresses ?? (
                      <span className="inline-block h-6 w-8 animate-pulse rounded bg-muted" />
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">Endereços</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10">
                  <CreditCard className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {stats.cards ?? (
                      <span className="inline-block h-6 w-8 animate-pulse rounded bg-muted" />
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">Tarjetas</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">Ações Rápidas</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link href={`/${slug}/addresses/new`}>
              <Card className="cursor-pointer border-0 shadow-sm transition-all active:scale-[0.97]">
                <CardContent className="flex flex-col items-center gap-2 pt-4 pb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium">Novo Endereço</span>
                </CardContent>
              </Card>
            </Link>
            <Link href={`/${slug}/cards/new`}>
              <Card className="cursor-pointer border-0 shadow-sm transition-all active:scale-[0.97]">
                <CardContent className="flex flex-col items-center gap-2 pt-4 pb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10">
                    <CreditCard className="h-6 w-6 text-emerald-500" />
                  </div>
                  <span className="text-sm font-medium">Nova Tarjeta</span>
                </CardContent>
              </Card>
            </Link>
            <Link href={`/${slug}/agenda/new`}>
              <Card className="cursor-pointer border-0 shadow-sm transition-all active:scale-[0.97]">
                <CardContent className="flex flex-col items-center gap-2 pt-4 pb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10">
                    <Calendar className="h-6 w-6 text-amber-500" />
                  </div>
                  <span className="text-sm font-medium">Novo Evento</span>
                </CardContent>
              </Card>
            </Link>
            <Link href={`/${slug}/settings`}>
              <Card className="cursor-pointer border-0 shadow-sm transition-all active:scale-[0.97]">
                <CardContent className="flex flex-col items-center gap-2 pt-4 pb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-500/10">
                    <Settings className="h-6 w-6 text-zinc-500" />
                  </div>
                  <span className="text-sm font-medium">Configurações</span>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        <div className="pt-4">
          <Button
            variant="ghost"
            className="w-full justify-center gap-2 text-muted-foreground"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </main>

      <MobileTabBar items={tabs} />
    </div>
  );
}

export default function OrgPage() {
  return (
    <React.Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      }
    >
      <OrgContent />
    </React.Suspense>
  );
}
