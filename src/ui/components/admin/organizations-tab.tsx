"use client";

import { LogIn, Pencil, Plus, Trash2, Users } from "lucide-react";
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
import { Input } from "@/ui/components/ui/input";
import { Skeleton } from "@/ui/components/ui/skeleton";
import { useToast } from "@/ui/components/ui/toast";
import { ConfirmDialog } from "./confirm-dialog";

export interface AdminOrganization {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  members: number;
  addresses: number;
  cards: number;
}

interface Member {
  id: string;
  name: string;
  role: string | null;
  userId: string | null;
  email: string | null;
  image: string | null;
}

function generateSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function OrganizationsTab() {
  const { show } = useToast();
  const [orgs, setOrgs] = React.useState<AdminOrganization[] | null>(null);
  const [error, setError] = React.useState("");
  const [createOpen, setCreateOpen] = React.useState(false);
  const [renameTarget, setRenameTarget] = React.useState<AdminOrganization | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminOrganization | null>(null);
  const [membersTarget, setMembersTarget] = React.useState<AdminOrganization | null>(null);

  const load = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/organizations");
      if (!res.ok) throw new Error();
      const data = await res.json();
      setOrgs(data.organizations);
      setError("");
    } catch {
      setError("Erro ao carregar organizações");
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  async function handleDelete() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/organizations/${deleteTarget.id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Erro ao excluir organização");
    show("Organização excluída", "success");
    await load();
  }

  if (!orgs && !error) {
    return (
      <output aria-label="Carregando organizações" className="block space-y-3">
        <Skeleton className="h-32 w-full rounded-lg" />
        <Skeleton className="h-32 w-full rounded-lg" />
        <Skeleton className="h-32 w-full rounded-lg" />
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

      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {orgs ? `${orgs.length} organização(ões)` : ""}
        </p>
        <Button size="sm" onClick={() => setCreateOpen(true)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Nova organização
        </Button>
      </div>

      {orgs && orgs.length === 0 && (
        <Card>
          <CardContent className="p-5 text-center text-sm text-muted-foreground">
            Nenhuma organização cadastrada.
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {orgs?.map((org) => (
          <Card key={org.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-extrabold tracking-tight text-display">
                    {org.name}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">
                    /{org.slug}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => (window.location.href = `/${org.slug}`)}
                    aria-label={`Entrar na organização ${org.name}`}
                  >
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    Entrar
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setMembersTarget(org)}
                    aria-label={`Ver membros de ${org.name}`}
                  >
                    <Users className="h-4 w-4" aria-hidden="true" />
                    Membros
                  </Button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="secondary">{org.members} membro(s)</Badge>
                <Badge variant="secondary">{org.addresses} endereço(s)</Badge>
                <Badge variant="secondary">{org.cards} tarjeta(s)</Badge>
              </div>

              <div className="mt-4 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => setRenameTarget(org)}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  Renomear
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="flex-1"
                  onClick={() => setDeleteTarget(org)}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  Excluir
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <CreateOrganizationDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={load}
      />

      <RenameOrganizationDialog
        target={renameTarget}
        onClose={() => setRenameTarget(null)}
        onRenamed={load}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        destructive
        title="Excluir organização"
        description={
          deleteTarget
            ? `Excluir "${deleteTarget.name}"? Membros, endereços e tarjetas serão removidos. Essa ação não pode ser desfeita.`
            : ""
        }
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />

      <MembersDialog org={membersTarget} onClose={() => setMembersTarget(null)} />
    </div>
  );
}

function CreateOrganizationDialog({
  open,
  onClose,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: () => Promise<void>;
}) {
  const { show } = useToast();
  const [name, setName] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setName("");
      setSlug("");
      setError("");
    }
  }, [open]);

  async function submit() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/organizations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erro ao criar organização");
      show("Organização criada", "success");
      await onCreated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar organização");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !busy) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nova organização</DialogTitle>
          <DialogDescription>Crie uma organização diretamente, sem token.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label htmlFor="orgName" className="mb-2 block text-sm font-semibold">
              Nome
            </label>
            <Input
              id="orgName"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSlug(generateSlug(e.target.value));
              }}
              placeholder="Minha Congregação"
              autoComplete="off"
              enterKeyHint="done"
            />
          </div>
          <div>
            <label htmlFor="orgSlug" className="mb-2 block text-sm font-semibold">
              Slug
            </label>
            <Input
              id="orgSlug"
              value={slug}
              onChange={(e) => setSlug(e.target.value.toLowerCase())}
              placeholder="minha-congregacao"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="done"
              className="font-mono"
            />
          </div>
        </div>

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
            disabled={busy || !name.trim() || !slug.trim()}
            className="w-full sm:w-auto"
          >
            {busy ? "Criando..." : "Criar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function RenameOrganizationDialog({
  target,
  onClose,
  onRenamed,
}: {
  target: AdminOrganization | null;
  onClose: () => void;
  onRenamed: () => Promise<void>;
}) {
  const { show } = useToast();
  const [name, setName] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (target) {
      setName(target.name);
      setError("");
    }
  }, [target]);

  async function submit() {
    if (!target) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/organizations/${target.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erro ao renomear");
      show("Organização renomeada", "success");
      await onRenamed();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao renomear");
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
          <DialogTitle>Renomear organização</DialogTitle>
          <DialogDescription>O slug permanece o mesmo.</DialogDescription>
        </DialogHeader>

        <div>
          <label htmlFor="renameOrg" className="mb-2 block text-sm font-semibold">
            Nome
          </label>
          <Input
            id="renameOrg"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="off"
            enterKeyHint="done"
          />
        </div>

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
            disabled={busy || !name.trim()}
            className="w-full sm:w-auto"
          >
            {busy ? "Salvando..." : "Salvar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function MembersDialog({ org, onClose }: { org: AdminOrganization | null; onClose: () => void }) {
  const { show } = useToast();
  const [members, setMembers] = React.useState<Member[] | null>(null);
  const [error, setError] = React.useState("");
  const [savingId, setSavingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!org) return;
    setMembers(null);
    setError("");
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch(`/api/admin/organizations/${org.id}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (!cancelled) setMembers(data.members);
      } catch {
        if (!cancelled) setError("Erro ao carregar membros");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [org]);

  async function changeRole(memberId: string, role: string) {
    setSavingId(memberId);
    try {
      const res = await fetch(`/api/admin/persons/${memberId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Erro ao alterar papel");
      setMembers((prev) => prev?.map((m) => (m.id === memberId ? { ...m, role } : m)) ?? null);
      show("Papel atualizado", "success");
    } catch (err) {
      show(err instanceof Error ? err.message : "Erro ao alterar papel", "error");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <Dialog open={org !== null} onOpenChange={(nextOpen) => (!nextOpen ? onClose() : undefined)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Membros — {org?.name}</DialogTitle>
          <DialogDescription>O papel de cada membro dentro da organização.</DialogDescription>
        </DialogHeader>

        {error && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        {!members && !error && (
          <div className="space-y-3">
            <Skeleton className="h-14 w-full rounded-lg" />
            <Skeleton className="h-14 w-full rounded-lg" />
            <Skeleton className="h-14 w-full rounded-lg" />
          </div>
        )}

        {members && members.length === 0 && (
          <p className="text-sm text-muted-foreground">Nenhum membro nesta organização.</p>
        )}

        {members && members.length > 0 && (
          <ul className="divide-y divide-border">
            {members.map((member) => (
              <li key={member.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{member.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {member.email ?? "Sem e-mail vinculado"}
                  </p>
                </div>
                <select
                  value={member.role ?? "member"}
                  onChange={(e) => changeRole(member.id, e.target.value)}
                  disabled={savingId === member.id}
                  aria-label={`Papel de ${member.name}`}
                  className="h-9 shrink-0 rounded-full border border-border bg-background px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  <option value="member">Membro</option>
                  <option value="admin">Administrador</option>
                  <option value="owner">Owner</option>
                </select>
              </li>
            ))}
          </ul>
        )}

        <DialogFooter>
          <Button variant="outline" size="lg" onClick={onClose} className="w-full sm:w-auto">
            Fechar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
