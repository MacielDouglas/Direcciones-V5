"use client";

import { Loader2, Plus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { useAuth } from "@/lib/auth-client";
import { Logo } from "@/ui/components/layout/logo";
import { Button } from "@/ui/components/ui/button";
import { Card, CardContent } from "@/ui/components/ui/card";
import { Input } from "@/ui/components/ui/input";

interface TokenInfo {
  valid: boolean;
  type: string;
  role: string;
  organizationId: string | null;
  canCreateOrganization: boolean;
  canJoinOrganization: boolean;
  expiresAt: string;
}

export default function CreateOrganizationPage() {
  const { status } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenParam = searchParams.get("token");

  const [token, setToken] = React.useState(tokenParam ?? "");
  const [tokenInfo, setTokenInfo] = React.useState<TokenInfo | null>(null);
  const [validating, setValidating] = React.useState(false);
  const [error, setError] = React.useState("");
  const [orgName, setOrgName] = React.useState("");
  const [orgSlug, setOrgSlug] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated" || checked) return;

    // Verifica se já pertence a uma organização
    let cancelled = false;
    async function redirectIfMember() {
      try {
        const response = await fetch("/api/organizations/current");
        if (!response.ok) {
          if (!cancelled) setChecked(true);
          return;
        }
        const data = await response.json();
        if (!cancelled && data.organization) {
          router.replace(`/${data.organization.slug}`);
        } else if (!cancelled) {
          setChecked(true);
        }
      } catch {
        if (!cancelled) setChecked(true);
      }
    }
    redirectIfMember();

    return () => {
      cancelled = true;
    };
  }, [status, router, checked]);

  const handleTokenChange = (value: string) => {
    const cleaned = value
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 9);
    setToken(cleaned);
    setTokenInfo(null);
    setError("");
  };

  const validateToken = React.useCallback(async (tokenValue: string) => {
    if (tokenValue.length !== 9) {
      setError("O token deve ter 9 caracteres");
      return;
    }

    setValidating(true);
    setError("");

    try {
      const response = await fetch("/api/tokens/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: tokenValue }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Token inválido");
        return;
      }

      // Verifica se é token de super user para criar organização
      if (!data.canCreateOrganization) {
        setError("Este token não permite criar uma organização");
        return;
      }

      setTokenInfo(data);
    } catch {
      setError("Erro ao validar token");
    } finally {
      setValidating(false);
    }
  }, []);

  // Se veio token na URL, valida automaticamente
  React.useEffect(() => {
    if (tokenParam && !tokenInfo && !validating && status === "authenticated") {
      validateToken(tokenParam);
    }
  }, [tokenParam, tokenInfo, validating, status, validateToken]);

  const handleValidate = () => {
    validateToken(token);
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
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

  if (status === "loading") {
    return (
      <output className="flex min-h-dvh items-center justify-center" aria-label="Carregando">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
        <span className="sr-only">Carregando...</span>
      </output>
    );
  }

  if (status === "authenticated" && !checked) {
    return (
      <output
        className="flex min-h-dvh items-center justify-center"
        aria-label="Verificando organização"
      >
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
        <span className="sr-only">Verificando sua organização...</span>
      </output>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col px-4 sm:px-6 py-6 sm:py-12">
      <div className="mx-auto w-full max-w-[380px]">
        {/* Cabeçalho */}
        <header>
          <Logo className="mb-2 block shrink-0" />
          <h1 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-[-0.03em] text-display">
            Criar organização
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
            Use seu token de administrador para criar uma nova congregação
          </p>
        </header>

        {/* Token (se não validado ainda) */}
        {!tokenInfo && (
          <section aria-labelledby="token-heading" className="mt-8">
            <h2 id="token-heading" className="sr-only">
              Token de acesso
            </h2>
            <label htmlFor="token" className="mb-2 block text-sm font-semibold">
              Token de acesso
            </label>
            <Input
              id="token"
              type="text"
              value={token}
              onChange={(e) => handleTokenChange(e.target.value)}
              placeholder="XXXXXXXXX"
              maxLength={9}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              className="h-14 w-full rounded-full border border-border bg-card px-6 text-center font-mono text-xl font-semibold tracking-[0.3em] shadow-pill placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              disabled={validating}
            />
            <p id="token-help" className="mt-2 text-xs text-muted-foreground">
              9 caracteres alfanuméricos
            </p>

            {error && (
              <p role="alert" className="mt-3 text-sm font-medium text-destructive">
                {error}
              </p>
            )}

            <Button
              onClick={handleValidate}
              disabled={token.length !== 9 || validating}
              size="lg"
              className="mt-5 w-full"
            >
              {validating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Validando...
                </>
              ) : (
                "Validar token"
              )}
            </Button>
          </section>
        )}

        {/* Formulário de criação */}
        {tokenInfo?.canCreateOrganization && (
          <Card className="mt-6">
            <CardContent className="space-y-4 p-5">
              <div>
                <label htmlFor="orgName" className="mb-2 block text-sm font-semibold">
                  Nome da organização
                </label>
                <Input
                  id="orgName"
                  type="text"
                  value={orgName}
                  onChange={(e) => {
                    setOrgName(e.target.value);
                    setOrgSlug(generateSlug(e.target.value));
                  }}
                  placeholder="Minha Congregação"
                  autoComplete="organization-name"
                  autoCapitalize="words"
                  enterKeyHint="done"
                />
              </div>
              <div>
                <label htmlFor="orgSlug" className="mb-2 block text-sm font-semibold">
                  Slug
                </label>
                <Input
                  id="orgSlug"
                  type="text"
                  value={orgSlug}
                  onChange={(e) => setOrgSlug(e.target.value.toLowerCase())}
                  placeholder="minha-congregacao"
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="done"
                  className="font-mono"
                />
              </div>
              {error && (
                <p role="alert" className="text-sm font-medium text-destructive">
                  {error}
                </p>
              )}
              <div className="flex gap-3 pt-1">
                <Button
                  variant="outline"
                  onClick={() => {
                    setTokenInfo(null);
                    setToken("");
                    setOrgName("");
                    setOrgSlug("");
                    setError("");
                  }}
                  size="lg"
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button onClick={handleCreate} disabled={submitting} size="lg" className="flex-1">
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Criando...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Criar organização
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Sem permissão */}
        {tokenInfo && !tokenInfo.canCreateOrganization && (
          <Card className="mt-6">
            <CardContent className="p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Este token não permite criar uma organização.{" "}
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => {
                    setTokenInfo(null);
                    setToken("");
                    setError("");
                  }}
                >
                  Tentar outro token
                </Button>
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
