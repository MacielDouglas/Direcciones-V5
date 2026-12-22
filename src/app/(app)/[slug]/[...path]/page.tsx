"use client";

import { Calendar, CreditCard, Home, MapPin, User } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import * as React from "react";
import { MobileHeader } from "@/ui/components/layout/mobile-header";
import { MobileTabBar, type TabItem } from "@/ui/components/layout/mobile-tab-bar";
import { ThemeToggle } from "@/ui/components/ui/theme-toggle";

function OrgSectionContent() {
  const params = useParams<{ slug: string; path: string[] }>();
  const slug = params.slug;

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

  return (
    <div className="flex min-h-dvh flex-col pb-20">
      <MobileHeader title="Direcciones" right={<ThemeToggle />} />

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <h2 className="text-lg font-extrabold tracking-tight text-display">Página em construção</h2>
        <p className="mt-1.5 max-w-xs text-sm text-muted-foreground">
          Esta seção ainda está sendo desenvolvida. Volte para o início para continuar.
        </p>
        <Link
          href={`/${slug}`}
          className="mt-6 flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Voltar para o início
        </Link>
      </main>

      <MobileTabBar items={tabs} />
    </div>
  );
}

/**
 * Fallback para rotas da organização ainda não implementadas.
 * Páginas reais criadas depois têm prioridade sobre este catch-all.
 */
export default function OrgSectionPage() {
  return (
    <React.Suspense
      fallback={
        <output className="flex min-h-dvh items-center justify-center" aria-label="Carregando">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
          <span className="sr-only">Carregando...</span>
        </output>
      }
    >
      <OrgSectionContent />
    </React.Suspense>
  );
}
