"use client";

import { AlertCircle, CheckCircle, Clock, Copy, KeyRound, ShieldCheck, Trash2 } from "lucide-react";
import * as React from "react";
import { Badge } from "@/ui/components/ui/badge";
import { Button } from "@/ui/components/ui/button";
import { Card, CardContent } from "@/ui/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/ui/components/ui/dialog";
import { Skeleton } from "@/ui/components/ui/skeleton";
import { useToast } from "@/ui/components/ui/toast";
import { ConfirmDialog } from "./confirm-dialog";

interface AdminToken {
  id: string;
  token: string;
  type: "OWNER_ONBOARDING" | "INVITE";
  role: string;
  organizationId: string | null;
  organizationName: string | null;
  organizationSlug: string | null;
  createdByPersonName: string | null;
  createdByUserEmail: string | null;
  personId: string | null;
  linkedPersonName: string | null;
  linkedUserEmail: string | null;
  expiresAt: string;
  usedAt: string | null;
  createdAt: string;
  isExpired: boolean;
  isUsed: boolean;
  usedByUserEmail: string | null;
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatusBadge(token: AdminToken) {
  if (token.isUsed) {
    return (
      <Badge variant="default">
        <CheckCircle className="mr-1 h-3 w-3" /> Usado
      </Badge>
    );
  }
  if (token.isExpired) {
    return (
      <Badge variant="destructive">
        <AlertCircle className="mr-1 h-3 w-3" /> Expirado
      </Badge>
    );
  }
  return (
    <Badge variant="secondary">
      <Clock className="mr-1 h-3 w-3" /> Válido
    </Badge>
  );
}

function getTypeLabel(type: "OWNER_ONBOARDING" | "INVITE") {
  return type === "OWNER_ONBOARDING" ? "Criação de org" : "Convite";
}

export function TokensTab() {
  const { show } = useToast();
  const [tokens, setTokens] = React.useState<AdminToken[] | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [showGenerate, setShowGenerate] = React.useState(false);
  const [newToken, setNewToken] = React.useState<{
    token: string;
    role: string;
    expiresAt: string;
  } | null>(null);
  const [genBusy, setGenBusy] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminToken | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/tokens/list");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setTokens(data.tokens);
    } catch {
      setError("Erro ao carregar tokens");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  async function generate() {
    setGenBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/tokens", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erro ao gerar token");
      setNewToken(data);
      setShowGenerate(false);
      show("Token gerado", "success");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao gerar token");
    } finally {
      setGenBusy(false);
    }
  }

  async function copy(tokenValue: string) {
    try {
      await navigator.clipboard.writeText(tokenValue);
      show("Token copiado", "success");
    } catch {
      show("Não foi possível copiar. Copie manualmente.", "error");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/admin/tokens?id=${deleteTarget.id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erro ao excluir token");
      show("Token excluído", "success");
      await load();
    } catch (err) {
      show(err instanceof Error ? err.message : "Erro ao excluir token", "error");
    } finally {
      setDeleteTarget(null);
    }
  }

  if (loading) {
    return (
      <output aria-label="Carregando tokens" className="block space-y-3">
        <Skeleton className="h-20 w-full rounded-lg" />
        <Skeleton className="h-20 w-full rounded-lg" />
        <Skeleton className="h-20 w-full rounded-lg" />
      </output>
    );
  }

  return (
    <div className="space-y-3">
      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      {/* Header com botão gerar */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold tracking-tight text-display">Tokens de acesso</h2>
        <Button size="sm" onClick={() => setShowGenerate(true)}>
          <KeyRound className="h-4 w-4" aria-hidden="true" />
          Gerar token
        </Button>
      </div>

      {/* Lista de tokens */}
      <Card>
        <CardContent className="p-0">
          {tokens && tokens.length === 0 ? (
            <div className="p-5 text-center text-sm text-muted-foreground">
              Nenhum token gerado ainda.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <th className="p-3">Token</th>
                    <th className="p-3">Tipo</th>
                    <th className="p-3">Papel</th>
                    <th className="p-3">Organização</th>
                    <th className="p-3">Criado por</th>
                    <th className="p-3">Usado por</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Expira</th>
                    <th className="p-3">Criado em</th>
                    <th className="p-3 w-[60px]"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {tokens?.map((t) => (
                    <tr key={t.id} className="hover:bg-muted/50">
                      <td className="p-3 font-mono text-xs">
                        <div className="flex items-center gap-2">
                          <code className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap">
                            {t.token}
                          </code>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => copy(t.token)}
                            title="Copiar token"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge variant="outline">{getTypeLabel(t.type)}</Badge>
                      </td>
                      <td className="p-3 font-medium capitalize">{t.role}</td>
                      <td className="p-3">
                        {t.organizationName ? (
                          <span className="truncate block max-w-[150px]">
                            {t.organizationName} ({t.organizationSlug})
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="p-3">
                        <div className="text-xs">
                          <div>{t.createdByPersonName ?? "—"}</div>
                          {t.createdByUserEmail && (
                            <div className="text-muted-foreground">{t.createdByUserEmail}</div>
                          )}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="text-xs">
                          {(t.linkedPersonName ?? t.usedByUserEmail) ? (
                            <>
                              <div>{t.linkedPersonName ?? "—"}</div>
                              {t.linkedUserEmail && (
                                <div className="text-muted-foreground">{t.linkedUserEmail}</div>
                              )}
                            </>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </div>
                      </td>
                      <td className="p-3">{getStatusBadge(t)}</td>
                      <td className="p-3 text-xs text-muted-foreground">
                        {formatDate(t.expiresAt)}
                      </td>
                      <td className="p-3 text-xs text-muted-foreground">
                        {formatDate(t.createdAt)}
                      </td>
                      <td className="p-3">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteTarget(t)}
                          title="Excluir"
                        >
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog gerar token */}
      <Dialog open={showGenerate} onOpenChange={setShowGenerate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Gerar token de owner</DialogTitle>
            <DialogDescription>
              Crie um token para convidar alguém a criar uma organização. O token expira em 72
              horas.
            </DialogDescription>
          </DialogHeader>
          <Button size="lg" className="mt-4 w-full" onClick={generate} disabled={genBusy}>
            {genBusy ? "Gerando..." : "Gerar token"}
          </Button>
          {newToken && (
            <div className="mt-4 space-y-3">
              <div>
                <p className="mb-2 text-sm font-semibold">Token gerado</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 overflow-x-auto rounded-lg border border-border bg-muted px-4 py-3 text-center font-mono text-xl font-bold tracking-[0.25em]">
                    {newToken.token}
                  </code>
                  <Button variant="outline" size="icon" onClick={() => copy(newToken.token)}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                <span>Válido até {formatDate(newToken.expiresAt)}</span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Papel: owner
                </span>
              </div>
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => setNewToken(null)}
              >
                Fechar
              </Button>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowGenerate(false)} disabled={genBusy}>
              Cancelar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirm delete */}
      <ConfirmDialog
        open={deleteTarget !== null}
        destructive
        title="Excluir token"
        description={deleteTarget ? `Excluir o token ${deleteTarget.token.slice(0, 4)}...?` : ""}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
