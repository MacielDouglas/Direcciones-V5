"use client";

import { Building, Calendar, ChevronRight, Home, MapPin, Search, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import * as React from "react";
import { MobileHeader } from "@/ui/components/layout/mobile-header";
import { MobileTabBar, type TabItem } from "@/ui/components/layout/mobile-tab-bar";
import { Card, CardContent } from "@/ui/components/ui/card";
import { ThemeToggle } from "@/ui/components/ui/theme-toggle";

const tabs: TabItem[] = [
  { href: "/", label: "Início", icon: <Home className="h-5 w-5" /> },
  { href: "/addresses", label: "Endereços", icon: <MapPin className="h-5 w-5" /> },
  { href: "/cards", label: "Tarjetas", icon: <Calendar className="h-5 w-5" /> },
  { href: "/agenda", label: "Agenda", icon: <Calendar className="h-5 w-5" /> },
  { href: "/profile", label: "Perfil", icon: <User className="h-5 w-5" /> },
];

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

const typeColors: Record<string, string> = {
  residencial: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  comercial: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  outro: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

export default function AddressesPage() {
  const { status } = useSession();
  const router = useRouter();
  const [addresses, setAddresses] = React.useState<Address[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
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
    if (!search.trim()) return addresses;
    const q = search.toLowerCase();
    return addresses.filter(
      (a) =>
        a.street.toLowerCase().includes(q) ||
        a.number.toLowerCase().includes(q) ||
        a.neighborhood.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        (a.businessName?.toLowerCase().includes(q) ?? false),
    );
  }, [addresses, search]);

  if (status === "loading") {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col pb-20">
      <MobileHeader
        title="Endereços"
        subtitle={`${addresses.length} cadastrado${addresses.length !== 1 ? "s" : ""}`}
        right={<ThemeToggle />}
      />

      <main className="flex-1 space-y-4 px-4 py-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar endereço..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border-0 shadow-sm">
                <CardContent className="pt-4 pb-4">
                  <div className="animate-pulse space-y-2">
                    <div className="h-4 w-3/4 rounded bg-muted" />
                    <div className="h-3 w-1/2 rounded bg-muted" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <MapPin className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">
              {search ? "Nenhum resultado" : "Nenhum endereço"}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {search ? "Tente buscar com outros termos" : "Cadastre seu primeiro endereço"}
            </p>
            {!search && (
              <Link
                href="/addresses/new"
                className="mt-4 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all active:scale-[0.97]"
              >
                Novo Endereço
              </Link>
            )}
          </div>
        )}

        {/* Address cards */}
        {!loading && filtered.length > 0 && (
          <div className="space-y-3">
            {filtered.map((addr) => (
              <Link key={addr.id} href={`/addresses/${addr.id}`}>
                <Card className="border-0 shadow-sm transition-all active:scale-[0.98]">
                  <CardContent className="pt-4 pb-4">
                    <div className="flex items-start gap-3">
                      {/* Type indicator */}
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${typeColors[addr.type] ?? typeColors.outro}`}
                      >
                        {addr.type === "comercial" ? (
                          <Building className="h-5 w-5" />
                        ) : (
                          <MapPin className="h-5 w-5" />
                        )}
                      </div>

                      {/* Info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="truncate text-sm font-semibold">
                            {addr.businessName || `${addr.street}, ${addr.number}`}
                          </h3>
                          {addr.pendingDeletion && (
                            <span className="shrink-0 rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] font-medium text-red-600 dark:text-red-400">
                              Excluindo
                            </span>
                          )}
                        </div>
                        <p className="truncate text-sm text-muted-foreground">
                          {addr.street}, {addr.number}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {addr.neighborhood} — {addr.city}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${typeColors[addr.type] ?? typeColors.outro}`}
                          >
                            {typeLabels[addr.type] ?? addr.type}
                          </span>
                          {addr.confirmed && (
                            <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-medium text-green-600 dark:text-green-400">
                              Confirmado
                            </span>
                          )}
                          {!addr.active && (
                            <span className="rounded-full bg-gray-500/10 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                              Inativo
                            </span>
                          )}
                        </div>
                      </div>

                      <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>

      <MobileTabBar items={tabs} />
    </div>
  );
}
