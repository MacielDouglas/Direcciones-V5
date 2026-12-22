"use client";

import { ArrowRight, Loader2, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { authClient, useAuth } from "@/lib/auth-client";
import { Logo } from "@/ui/components/layout/logo";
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
  const { status } = useAuth();
  const router = useRouter();
  const [token, setToken] = React.useState("");
  const [tokenInfo, setTokenInfo] = React.useState<TokenInfo | null>(null);
  const [validating, setValidating] = React.useState(false);
  const [error, setError] = React.useState("");
  const [showCreateForm, setShowCreateForm] = React.useState(false);
  const [orgName, setOrgName] = React.useState("");
  const [orgSlug, setOrgSlug] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [hasOrganization, setHasOrganization] = React.useState<boolean | null>(null);
  const [deleting, setDeleting] = React.useState(false);
  const [deleteAccountOpen, setDeleteAccountOpen] = React.useState(false);
  const [checked, setChecked] = React.useState(false);
  const deleteDialogTitleId = React.useId();

  React.useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated" || checked) return;

    // Já pertence a uma organização → home dela (não deve ficar parado no /welcome)
    let cancelled = false;
    async function redirectIfMember() {
      try {
        const response = await fetch("/api/organizations/current");
        if (!response.ok) {
          if (!cancelled) {
            setHasOrganization(false);
            setChecked(true);
          }
          return;
        }
        const data = await response.json();
        if (!cancelled && data.organization) {
          router.replace(`/${data.organization.slug}`);
        } else if (!cancelled) {
          setHasOrganization(false);
          setChecked(true);
        }
      } catch {
        if (!cancelled) {
          setHasOrganization(false);
          setChecked(true);
        }
      }
    }
    redirectIfMember();

    return () => {
      cancelled = true;
    };
  }, [status, router, checked]);

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: { onSuccess: () => router.replace("/login") },
    });
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    setError("");

    try {
      const response = await fetch("/api/users/delete", {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Erro ao excluir conta");
        return;
      }

      await authClient.signOut({
        fetchOptions: { onSuccess: () => router.replace("/login") },
      });
    } catch {
      setError("Erro ao excluir conta");
    } finally {
      setDeleting(false);
    }
  };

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
      <output className="flex min-h-dvh items-center justify-center" aria-label="Carregando">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-foreground border-t-transparent" />
        <span className="sr-only">Carregando...</span>
      </output>
    );
  }

  // Usuário autenticado: verifica se pertence a uma organização antes de mostrar o welcome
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
            Digite seu token de acesso
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
            Peça um token ao administrador da sua congregação para continuar
          </p>
        </header>

        {/* Token */}
        <section aria-labelledby="token-heading" className="mt-8">
          <h2 id="token-heading" className="sr-only">
            Token de acesso
          </h2>
          <label htmlFor="token" className="mb-2 block text-sm font-semibold">
            Token de acesso
          </label>
          <input
            id="token"
            type="text"
            value={token}
            onChange={(e) => handleTokenChange(e.target.value)}
            placeholder="XXXXXXXXX"
            maxLength={9}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="token-help"
            aria-invalid={error ? true : undefined}
            enterKeyHint="done"
            className="h-14 w-full rounded-full border border-border bg-card px-6 text-center font-mono text-xl font-semibold tracking-[0.3em] shadow-pill placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            disabled={!!tokenInfo}
          />
          <p id="token-help" className="mt-2 text-xs text-muted-foreground">
            9 caracteres alfanuméricos
          </p>

          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          {!tokenInfo && (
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
          )}
        </section>

        {/* Sair da conta */}
        {status === "authenticated" && (
          <Card className="mt-6">
            <CardContent className="p-5">
              <h2 className="text-lg font-extrabold tracking-tight text-display">Sair da conta</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Encerrar sua sessão e retornar à página de login.
              </p>
              <Button onClick={handleSignOut} size="lg" className="mt-5 w-full">
                Sair da conta
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Sem organização — sair da aplicação */}
        {hasOrganization === false && !tokenInfo && (
          <Card className="mt-6">
            <CardContent className="p-5">
              <h2 className="text-lg font-extrabold tracking-tight text-display">
                Você não possui uma organização
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Você não está vinculado a nenhuma organização. Se desejar, pode excluir sua conta e
                sair completamente da aplicação.
              </p>
              <Button
                onClick={() => setDeleteAccountOpen(true)}
                disabled={deleting}
                variant="destructive"
                size="lg"
                className="mt-5 w-full"
              >
                {deleting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                )}
                Excluir minha conta
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Token válido — entrar */}
        {tokenInfo?.canJoinOrganization && (
          <Card className="mt-6">
            <CardContent className="p-5">
              <h2 className="text-lg font-extrabold tracking-tight text-display">
                Entrar na organização
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Você será adicionado como{" "}
                <span className="font-semibold text-foreground">
                  {tokenInfo.role === "member"
                    ? "membro"
                    : tokenInfo.role === "admin"
                      ? "administrador"
                      : "proprietário"}
                </span>
              </p>
              <Button onClick={handleJoin} disabled={submitting} size="lg" className="mt-5 w-full">
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
                Entrar
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Token válido — criar */}
        {tokenInfo?.canCreateOrganization && !showCreateForm && (
          <Card className="mt-6">
            <CardContent className="p-5">
              <h2 className="text-lg font-extrabold tracking-tight text-display">
                Criar organização
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Este token permite criar uma nova organização no Direcciones
              </p>
              <Button onClick={() => setShowCreateForm(true)} size="lg" className="mt-5 w-full">
                <Plus className="h-4 w-4" aria-hidden="true" />
                Criar organização
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Formulário de criação */}
        {tokenInfo?.canCreateOrganization && showCreateForm && (
          <Card className="mt-6">
            <CardContent className="space-y-4 p-5">
              <div>
                <label htmlFor="orgName" className="mb-2 block text-sm font-semibold">
                  Nome da organização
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
                  autoComplete="organization-name"
                  autoCapitalize="words"
                  enterKeyHint="done"
                  className="h-12 w-full rounded-full border border-border bg-background px-4 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                />
              </div>
              <div>
                <label htmlFor="orgSlug" className="mb-2 block text-sm font-semibold">
                  Slug
                </label>
                <input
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
                  className="h-12 w-full rounded-full border border-border bg-background px-4 font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                />
              </div>
              <div className="flex gap-3 pt-1">
                <Button
                  variant="outline"
                  onClick={() => setShowCreateForm(false)}
                  size="lg"
                  className="flex-1"
                >
                  Voltar
                </Button>
                <Button onClick={handleCreate} disabled={submitting} size="lg" className="flex-1">
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                  Criar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Sem permissão */}
        {tokenInfo && !tokenInfo.canJoinOrganization && !tokenInfo.canCreateOrganization && (
          <Card className="mt-6">
            <CardContent className="p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Este token não permite nenhuma ação. Solicite um novo token ao administrador.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Dialog open={deleteAccountOpen} onOpenChange={setDeleteAccountOpen}>
        <DialogContent className="sm:max-w-[360px]" aria-labelledby={deleteDialogTitleId}>
          <DialogHeader className="space-y-2">
            <DialogTitle id={deleteDialogTitleId}>Excluir minha conta</DialogTitle>
            <DialogDescription>
              Essa ação encerrará sua sessão e não pode ser desfeita. Tem certeza?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="pt-6">
            <Button
              variant="outline"
              onClick={() => setDeleteAccountOpen(false)}
              size="lg"
              className="w-full sm:w-auto"
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteAccount}
              disabled={deleting}
              size="lg"
              className="w-full sm:w-auto"
            >
              {deleting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                "Excluir minha conta"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
