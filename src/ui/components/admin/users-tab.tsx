"use client";

import { ShieldCheck, Trash2, UserPlus } from "lucide-react";
import * as React from "react";
import { useAuth } from "@/lib/auth-client";
import { Avatar } from "@/ui/components/ui/avatar";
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
import type { AdminOrganization } from "./organizations-tab";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  isSuperUser: boolean;
  personId: string | null;
  role: string | null;
  organizationId: string | null;
  organizationName: string | null;
  hasOrganization: boolean;
}

const ROLE_LABELS: Record<string, string> = {
  member: "Membro",
  admin: "Administrador",
  owner: "Owner",
};

export function UsersTab() {
  const { session } = useAuth();
  const { show } = useToast();
  const [users, setUsers] = React.useState<AdminUser[] | null>(null);
  const [orgs, setOrgs] = React.useState<AdminOrganization[] | null>(null);
  const [error, setError] = React.useState("");
  const [filterOrgId, setFilterOrgId] = React.useState<string>("all"); // "all", "none", or org id
  const [deleteTarget, setDeleteTarget] = React.useState<AdminUser | null>(null);
  const [promoteTarget, setPromoteTarget] = React.useState<AdminUser | null>(null);

  const loadUsers = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setUsers(data.users);
      setError("");
    } catch {
      setError("Erro ao carregar usuários");
    }
  }, []);

  const loadOrgs = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/organizations");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setOrgs(data.organizations);
    } catch {
      // silencioso - filtro de org não bloqueia a lista de usuários
    }
  }, []);

  React.useEffect(() => {
    loadUsers();
    loadOrgs();
  }, [loadUsers, loadOrgs]);

  const visible = React.useMemo(() => {
    if (!users) return null;
    if (filterOrgId === "all") return users;
    if (filterOrgId === "none") return users.filter((u) => !u.hasOrganization);
    return users.filter((u) => u.organizationId === filterOrgId);
  }, [users, filterOrgId]);

  const withoutOrgCount = React.useMemo(
    () => users?.filter((u) => !u.hasOrganization).length ?? 0,
    [users],
  );

  const filterOptions = React.useMemo(() => {
    const options: { value: string; label: string }[] = [
      { value: "all", label: "Todas as organizações" },
      { value: "none", label: `Sem organização (${withoutOrgCount})` },
    ];
    if (orgs) {
      orgs.forEach((org) => {
        const count = users?.filter((u) => u.organizationId === org.id).length ?? 0;
        options.push({ value: org.id, label: `${org.name} (${count})` });
      });
    }
    return options;
  }, [orgs, users, withoutOrgCount]);

  async function handleDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/users/${deleteTarget.id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Erro ao remover usuário");
    show("Usuário removido", "success");
    await loadUsers();
  }

  if (!users && !error) {
    return (
      <output aria-label="Carregando usuários" className="block space-y-3">
        <Skeleton className="h-20 w-full rounded-lg" />
        <Skeleton className="h-20 w-full rounded-lg" />
        <Skeleton className="h-20 w-full rounded-lg" />
      </output>
    );
  }

  return (
    <div>
      {error && (
        <p role="alert" className="mb-4 text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{users ? `${users.length} usuário(s)` : ""}</p>
        <div className="flex items-center gap-2">
          <label htmlFor="orgFilter" className="sr-only">
            Filtrar por organização
          </label>
          <select
            id="orgFilter"
            value={filterOrgId}
            onChange={(e) => setFilterOrgId(e.target.value)}
            className="h-10 w-[220px] rounded-full border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            {filterOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visible && visible.length === 0 && (
        <Card>
          <CardContent className="p-5 text-center text-sm text-muted-foreground">
            {filterOrgId === "none"
              ? "Todos os usuários pertencem a uma organização."
              : filterOrgId !== "all" && orgs
                ? `Nenhum usuário na organização selecionada.`
                : "Nenhum usuário."}
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {visible?.map((user) => {
          const isSelf = user.id === session?.user?.id;
          const canPromote = user.role !== "owner" || !user.hasOrganization;

          return (
            <Card key={user.id}>
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <Avatar
                    className="h-10 w-10 shrink-0"
                    src={user.image}
                    alt={user.name}
                    fallback={user.name
                      .split(" ")
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-base font-extrabold tracking-tight text-display">
                        {user.name}
                      </h3>
                      {user.isSuperUser && (
                        <Badge variant="accent">
                          <ShieldCheck className="mr-1 h-3 w-3" aria-hidden="true" />
                          Super
                        </Badge>
                      )}
                    </div>
                    <p className="truncate text-sm text-muted-foreground">{user.email}</p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {user.hasOrganization ? (
                        <>
                          <Badge variant="secondary">{user.organizationName}</Badge>
                          <Badge variant="outline">{ROLE_LABELS[user.role ?? "member"]}</Badge>
                        </>
                      ) : (
                        <Badge variant="destructive">Sem organização</Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  {canPromote && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setPromoteTarget(user)}
                    >
                      <UserPlus className="h-4 w-4" aria-hidden="true" />
                      Promover
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    className="flex-1"
                    onClick={() => setDeleteTarget(user)}
                    disabled={isSelf}
                    title={isSelf ? "Você não pode remover a própria conta" : undefined}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Remover
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <PromoteDialog
        target={promoteTarget}
        onClose={() => setPromoteTarget(null)}
        onPromoted={loadUsers}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        destructive
        title="Remover usuário"
        description={
          deleteTarget
            ? `Remover "${deleteTarget.name}" (${deleteTarget.email})? O vínculo com a organização será perdido e a ação não pode ser desfeita.`
            : ""
        }
        confirmLabel="Remover"
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}

function PromoteDialog({
  target,
  onClose,
  onPromoted,
}: {
  target: AdminUser | null;
  onClose: () => void;
  onPromoted: () => Promise<void>;
}) {
  const { show } = useToast();
  const [orgs, setOrgs] = React.useState<AdminOrganization[] | null>(null);
  const [selected, setSelected] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (!target) return;
    setSelected(target.organizationId ?? "");
    setError("");
    setOrgs(null);
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/admin/organizations");
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (!cancelled) setOrgs(data.organizations);
      } catch {
        if (!cancelled) setError("Erro ao carregar organizações");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [target]);

  async function submit() {
    if (!target) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/users/${target.id}/promote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organizationId: selected }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erro ao promover usuário");
      show(`${target.name} agora é owner`, "success");
      await onPromoted();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao promover usuário");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open={target !== null}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !busy) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Promover para owner</DialogTitle>
          <DialogDescription>
            {target
              ? `Escolha a organização em que ${target.name} será owner.`
              : "Escolha a organização."}
          </DialogDescription>
        </DialogHeader>

        {orgs && orgs.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Nenhuma organização cadastrada. Crie uma na aba Organizações.
          </p>
        )}

        {orgs && orgs.length > 0 && (
          <div>
            <label htmlFor="promoteOrg" className="mb-2 block text-sm font-semibold">
              Organização
            </label>
            <select
              id="promoteOrg"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              className="h-12 w-full rounded-full border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Selecione...</option>
              {orgs.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {error && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        <DialogFooter className="pt-4">
          <Button
            variant="outline"
            size="lg"
            onClick={onClose}
            disabled={busy}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            size="lg"
            onClick={submit}
            disabled={busy || !selected || !orgs}
            className="w-full sm:w-auto"
          >
            {busy ? "Promovendo..." : "Promover"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
