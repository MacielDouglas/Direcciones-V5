"use client";

import { Copy, KeyRound, ShieldCheck } from "lucide-react";
import * as React from "react";
import { Button } from "@/ui/components/ui/button";
import { Card, CardContent } from "@/ui/components/ui/card";
import { Skeleton } from "@/ui/components/ui/skeleton";
import { useToast } from "@/ui/components/ui/toast";

interface GeneratedToken {
  token: string;
  role: string;
  expiresAt: string;
}

export function TokensTab() {
  const { show } = useToast();
  const [token, setToken] = React.useState<GeneratedToken | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");

  async function generate() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/tokens", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erro ao gerar token");
      setToken(data);
      show("Token gerado", "success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao gerar token");
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    if (!token) return;
    try {
      await navigator.clipboard.writeText(token.token);
      show("Token copiado", "success");
    } catch {
      show("Não foi possível copiar. Copie manualmente.", "error");
    }
  }

  const expiresLabel = token
    ? new Date(token.expiresAt).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div className="space-y-3">
      <Card>
        <CardContent className="p-5">
          <div className="flex items-start gap-3">
            <div
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted"
            >
              <KeyRound className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-base font-extrabold tracking-tight text-display">
                Token de owner
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Gere um token para convidar alguém a criar uma organização no Direcciones. Quem usar
                o token poderá criar uma organização e se tornar owner dela.
              </p>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          <Button size="lg" className="mt-4 w-full" onClick={generate} disabled={busy}>
            {busy ? "Gerando..." : token ? "Gerar novo token" : "Gerar token"}
          </Button>
        </CardContent>
      </Card>

      {busy && !token && <Skeleton className="h-24 w-full rounded-lg" />}

      {token && (
        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Token gerado
            </p>
            <div className="mt-2 flex items-center gap-2">
              <code className="flex-1 overflow-x-auto rounded-lg border border-border bg-muted px-4 py-3 text-center font-mono text-xl font-bold tracking-[0.25em]">
                {token.token}
              </code>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-xs text-muted-foreground">
              <span>Válido até {expiresLabel}</span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Papel: owner
              </span>
            </div>
            <Button variant="outline" size="lg" className="mt-4 w-full" onClick={copy}>
              <Copy className="h-4 w-4" aria-hidden="true" />
              Copiar token
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
