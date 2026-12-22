import Link from "next/link";
import type * as React from "react";
import { Logo } from "@/ui/components/layout/logo";

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  siblingHref: string;
  siblingLabel: string;
  children: React.ReactNode;
}

interface LegalSectionProps {
  title: string;
  children: React.ReactNode;
}

/**
 * Shell das páginas legais (Termos de Uso e Política de Privacidade):
 * cabeçalho com a marca, título, data de atualização e navegação cruzada.
 * Sem "use client" — renderiza como componente de servidor.
 */
export function LegalPage({
  title,
  lastUpdated,
  siblingHref,
  siblingLabel,
  children,
}: LegalPageProps) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[640px] flex-col px-6 py-8">
      <header className="flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          aria-label="Direcciones — ir para a página inicial"
        >
          <Logo size={28} />
          <span className="text-sm font-semibold tracking-tight">Direcciones</span>
        </Link>
        <Link
          href="/"
          className="rounded-full text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Voltar
        </Link>
      </header>

      <main className="flex-1 pb-16 pt-10">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.02em]">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">Última atualização: {lastUpdated}</p>

        <div className="mt-8 space-y-8">{children}</div>
      </main>

      <footer className="border-t border-border pt-6 text-sm text-muted-foreground">
        <Link
          href={siblingHref}
          className="underline underline-offset-4 transition-colors hover:text-foreground"
        >
          {siblingLabel}
        </Link>
      </footer>
    </div>
  );
}

/** Seção numerada das páginas legais: título + parágrafos/listas. */
export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section>
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      <div className="mt-2 space-y-3 text-[15px] leading-relaxed">{children}</div>
    </section>
  );
}
