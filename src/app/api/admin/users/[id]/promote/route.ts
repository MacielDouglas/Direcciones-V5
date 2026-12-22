import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/infrastructure/database";
import { organization, person, user } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

/**
 * Promove um usuário para owner de uma organização.
 * Cria o vínculo (person) ou ajusta o existente — desde que não pertença a outra organização.
 */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const { id } = await params;
    const body = await request.json();
    const organizationId = typeof body.organizationId === "string" ? body.organizationId : "";

    if (!organizationId) {
      return NextResponse.json({ error: "Organização é obrigatória" }, { status: 400 });
    }

    const orgs = await db
      .select({ id: organization.id })
      .from(organization)
      .where(eq(organization.id, organizationId))
      .limit(1);
    if (orgs.length === 0) {
      return NextResponse.json({ error: "Organização não encontrada" }, { status: 404 });
    }

    const users = await db
      .select({ id: user.id, name: user.name })
      .from(user)
      .where(eq(user.id, id))
      .limit(1);
    if (users.length === 0) {
      return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 });
    }

    const persons = await db
      .select({ id: person.id, organizationId: person.organizationId })
      .from(person)
      .where(eq(person.userId, id))
      .limit(1);

    if (persons.length > 0) {
      const existing = persons[0];
      if (existing.organizationId && existing.organizationId !== organizationId) {
        return NextResponse.json(
          { error: "Este usuário já pertence a outra organização" },
          { status: 409 },
        );
      }

      const updated = await db
        .update(person)
        .set({ organizationId, role: "owner" })
        .where(eq(person.id, existing.id))
        .returning({ id: person.id, role: person.role });
      return NextResponse.json({ person: updated[0] });
    }

    const created = await db
      .insert(person)
      .values({ organizationId, userId: id, name: users[0].name, role: "owner" })
      .returning({ id: person.id, role: person.role });

    return NextResponse.json({ person: created[0] }, { status: 201 });
  } catch (error) {
    console.error("Erro ao promover usuário:", error);
    return NextResponse.json({ error: "Erro ao promover usuário" }, { status: 500 });
  }
}
