"use client";

import { Calendar, ChevronRight, Home, MapPin, Search, User } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as React from "react";
import { useAuth } from "@/lib/auth-client";
import { MobileHeader } from "@/ui/components/layout/mobile-header";
import { MobileTabBar, type TabItem } from "@/ui/components/layout/mobile-tab-bar";
import { ThemeToggle } from "@/ui/components/ui/theme-toggle";

interface Address {
  id: string;
  type: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  latitude: number | null;
  longitude: number | null;
  image: string | null;
  info: string | null;
  businessName: string | null;
  active: boolean;
  confirmed: boolean;
  cardId: string | null;
  pendingDeletion: boolean;
  createdAt: string;
}

const typeLabels: Record<string, string> = {
  residencial: "Residencial",
  comercial: "Comercial",
  outro: "Outro",
};

const filters = [
  { id: "all", label: "Todos" },
  { id: "residencial", label: "Residencial" },
  { id: "comercial", label: "Comercial" },
  { id: "confirmed", label: "Confirmados" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function AddressesContent() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const { status } = useAuth();
  const router = useRouter();
  const [addresses, setAddresses] = React.useState<Address[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState<FilterId>("all");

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
      icon: <Calendar className="h-5 w-5" aria-hidden="true" />,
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
      router.replace("/login");
    }
  }, [status, router]);

  React.useEffect(() => {
    if (status !== "authenticated") return;

    async function fetchAddresses() {
      try {
        const response = await fetch("/api/addresses");
        if (response.ok) {
          const data = await response.json();
          setAddresses(data.addresses);
        }
      } catch (error) {
        console.error("Erro ao buscar endereços:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAddresses();
  }, [status]);

  const filtered = React.useMemo(() => {
    let list = addresses;

    if (filter === "confirmed") {
      list = list.filter((a) => a.confirmed);
    } else if (filter !== "all") {
      list = list.filter((a) => a.type === filter);
    }

    if (!search.trim()) return list;
    const q = search.toLowerCase();
    return list.filter(
      (a) =>
        a.street.toLowerCase().includes(q) ||
        a.number.toLowerCase().includes(q) ||
        a.neighborhood.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        (a.businessName?.toLowerCase().includes(q) ?? false),
    );
  }, [addresses, search, filter]);

  if (status === "loading") {
    return (
      <output className="flex min-h-dvh items-center justify-center" aria-label="Carregando">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
        <span className="sr-only">Carregando...</span>
      </output>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col pb-20">
      <MobileHeader
        title="Endereços"
        subtitle={`${addresses.length} cadastrado${addresses.length !== 1 ? "s" : ""}`}
        right={<ThemeToggle />}
      />

      <main className="flex-1 pb-6">
        {/* Busca */}
        <div className="sticky top-14 z-30 bg-background/95 px-4 pb-3 pt-4 backdrop-blur-lg supports-[backdrop-filter]:bg-background/80">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="search" className="sr-only">
              Buscar endereço
            </label>
            <input
              id="search"
              type="search"
              placeholder="Buscar por rua, bairro ou cidade"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 w-full rounded-full border border-border/70 bg-card pl-11 pr-4 text-[15px] shadow-pill placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            />
          </div>

          {/* Filtros */}
          <ul
            aria-label="Filtrar endereços"
            className="hide-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4"
          >
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <li key={f.id} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={
                      active
                        ? "flex h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        : "flex h-9 items-center rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    }
                  >
                    {f.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Loading */}
        {loading && (
          <output className="block space-y-3 px-4" aria-label="Carregando endereços">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-xl border border-border/70 bg-card p-4 shadow-card">
                <div className="animate-pulse space-y-2">
                  <div className="h-4 w-2/3 rounded-full bg-muted" />
                  <div className="h-3.5 w-1/2 rounded-full bg-muted" />
                </div>
              </div>
            ))}
            <span className="sr-only">Carregando endereços...</span>
          </output>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <h2 className="text-lg font-extrabold tracking-tight text-display">
              {search || filter !== "all" ? "Nenhum resultado" : "Nenhum endereço ainda"}
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {search || filter !== "all"
                ? "Tente buscar ou filtrar com outros termos"
                : "Cadastre o primeiro endereço da sua congregação"}
            </p>
            {!search && filter === "all" && (
              <Link
                href={`/${slug}/addresses/new`}
                className="mt-6 flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Novo endereço
              </Link>
            )}
          </div>
        )}

        {/* Lista */}
        {!loading && filtered.length > 0 && (
          <ul aria-label="Lista de endereços" className="space-y-3 px-4">
            {filtered.map((addr) => (
              <li key={addr.id}>
                <Link
                  href={`/${slug}/addresses/${addr.id}`}
                  className="flex items-start gap-3 rounded-xl border border-border/70 bg-card p-4 shadow-card transition-shadow hover:shadow-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  aria-label={`${addr.businessName || `${addr.street}, ${addr.number}`}, ${addr.neighborhood}, ${addr.city}`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[15px] font-bold tracking-tight">
                        {addr.businessName || `${addr.street}, ${addr.number}`}
                      </span>
                      {addr.pendingDeletion && (
                        <span className="shrink-0 rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-semibold text-destructive">
                          Excluindo
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-sm text-muted-foreground">
                      {addr.street}, {addr.number}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {addr.neighborhood} — {addr.city}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {typeLabels[addr.type] ?? addr.type}
                      </span>
                      {addr.confirmed && (
                        <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                          Confirmado
                        </span>
                      )}
                      {!addr.active && (
                        <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                          Inativo
                        </span>
                      )}
                    </div>
                  </div>
                  <ChevronRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>

      <MobileTabBar items={tabs} />
    </div>
  );
}

export default function AddressesPage() {
  return (
    <React.Suspense
      fallback={
        <output className="flex min-h-dvh items-center justify-center" aria-label="Carregando">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
          <span className="sr-only">Carregando...</span>
        </output>
      }
    >
      <AddressesContent />
    </React.Suspense>
  );
}
