"use client";

import { ArrowRight, Building, KeyRound, Loader2, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import * as React from "react";
import { Button } from "@/ui/components/ui/button";
import { Card, CardContent } from "@/ui/components/ui/card";

interface TokenInfo {
  valid: boolean;
  type: string;
  role: string;
  organizationId: string | null;
  canCreateOrganization: boolean;
  canJoinOrganization: boolean;
  expiresAt: string;
}

export default function WelcomePage() {
  const { status } = useSession();
  const router = useRouter();
  const [token, setToken] = React.useState("");
  const [tokenInfo, setTokenInfo] = React.useState<TokenInfo | null>(null);
  const [validating, setValidating] = React.useState(false);
  const [error, setError] = React.useState("");
  const [showCreateForm, setShowCreateForm] = React.useState(false);
  const [orgName, setOrgName] = React.useState("");
  const [orgSlug, setOrgSlug] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const handleTokenChange = (value: string) => {
    const cleaned = value
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 9);
    setToken(cleaned);
    setTokenInfo(null);
    setError("");
    setShowCreateForm(false);
  };

  const handleValidate = async () => {
    if (token.length !== 9) {
      setError("O token deve ter 9 caracteres");
      return;
    }

    setValidating(true);
    setError("");

    try {
      const response = await fetch("/api/tokens/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Token inválido");
        return;
      }

      setTokenInfo(data);
    } catch {
      setError("Erro ao validar token");
    } finally {
      setValidating(false);
    }
  };

  const handleJoin = async () => {
    if (!tokenInfo) return;

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/organizations/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Erro ao entrar na organização");
        return;
      }

      router.push(`/${data.organizationSlug}`);
    } catch {
      setError("Erro ao processar");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreate = async () => {
    if (!orgName.trim() || !orgSlug.trim()) {
      setError("Preencha todos os campos");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/organizations/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, name: orgName, slug: orgSlug }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Erro ao criar organização");
        return;
      }

      router.push(`/${data.organizationSlug}`);
    } catch {
      setError("Erro ao processar");
    } finally {
      setSubmitting(false);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  if (status === "loading") {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <KeyRound className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold">Bem-vindo ao Direcciones</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Para continuar, você precisa de um token de acesso
          </p>
        </div>

        {/* Token Input */}
        <Card className="border-0 shadow-sm">
          <CardContent className="pt-4 pb-4 space-y-4">
            <div>
              <label htmlFor="token" className="mb-2 block text-sm font-medium">
                Token de acesso
              </label>
              <input
                id="token"
                type="text"
                value={token}
                onChange={(e) => handleTokenChange(e.target.value)}
                placeholder="XXXXXXXXX"
                maxLength={9}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-center font-mono text-lg tracking-widest placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                disabled={!!tokenInfo}
              />
              <p className="mt-2 text-xs text-muted-foreground">9 caracteres alfanuméricos</p>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            {!tokenInfo && (
              <Button
                onClick={handleValidate}
                disabled={token.length !== 9 || validating}
                className="w-full"
              >
                {validating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Validando...
                  </>
                ) : (
                  "Validar Token"
                )}
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Token Valid - Join */}
        {tokenInfo?.canJoinOrganization && (
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-4 pb-4 space-y-4">
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10">
                  <Building className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold">Entrar em Organização</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Você será adicionado como{" "}
                  <span className="font-medium text-foreground">
                    {tokenInfo.role === "member"
                      ? "Membro"
                      : tokenInfo.role === "admin"
                        ? "Administrador"
                        : "Proprietário"}
                  </span>
                </p>
              </div>
              <Button onClick={handleJoin} disabled={submitting} className="w-full">
                {submitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight className="mr-2 h-4 w-4" />
                )}
                Entrar na Organização
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Token Valid - Create */}
        {tokenInfo?.canCreateOrganization && !showCreateForm && (
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-4 pb-4 space-y-4">
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Criar Nova Organização</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Este token permite criar uma organização
                </p>
              </div>
              <Button onClick={() => setShowCreateForm(true)} className="w-full">
                <Plus className="mr-2 h-4 w-4" />
                Criar Organização
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Create Form */}
        {tokenInfo?.canCreateOrganization && showCreateForm && (
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-4 pb-4 space-y-4">
              <div>
                <label htmlFor="orgName" className="mb-2 block text-sm font-medium">
                  Nome da Organização
                </label>
                <input
                  id="orgName"
                  type="text"
                  value={orgName}
                  onChange={(e) => {
                    setOrgName(e.target.value);
                    setOrgSlug(generateSlug(e.target.value));
                  }}
                  placeholder="Minha Congregação"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label htmlFor="orgSlug" className="mb-2 block text-sm font-medium">
                  Slug
                </label>
                <input
                  id="orgSlug"
                  type="text"
                  value={orgSlug}
                  onChange={(e) => setOrgSlug(e.target.value.toLowerCase())}
                  placeholder="minha-congregacao"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button onClick={handleCreate} disabled={submitting} className="flex-1">
                  {submitting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="mr-2 h-4 w-4" />
                  )}
                  Criar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* No permission */}
        {tokenInfo && !tokenInfo.canJoinOrganization && !tokenInfo.canCreateOrganization && (
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-4 pb-4 text-center">
              <p className="text-sm text-muted-foreground">
                Este token não permite nenhuma ação. Solicite um novo token.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
