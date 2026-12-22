import { asc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/infrastructure/database";
import { organization, person, user } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

type Params = { params: Promise<{ id: string }> };

/** Detalhe da organização com a lista de membros e seus papéis. */
export async function GET(_request: Request, { params }: Params) {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const { id } = await params;

    const orgs = await db.select().from(organization).where(eq(organization.id, id)).limit(1);
    if (orgs.length === 0) {
      return NextResponse.json({ error: "Organização não encontrada" }, { status: 404 });
    }

    const members = await db
      .select({
        id: person.id,
        name: person.name,
        role: person.role,
        userId: person.userId,
        email: user.email,
        image: user.image,
      })
      .from(person)
      .leftJoin(user, eq(user.id, person.userId))
      .where(eq(person.organizationId, id))
      .orderBy(asc(person.name));

    return NextResponse.json({ organization: orgs[0], members });
  } catch (error) {
    console.error("Erro ao buscar organização:", error);
    return NextResponse.json({ error: "Erro ao carregar organização" }, { status: 500 });
  }
}

/** Renomeia a organização. */
export async function PATCH(request: Request, { params }: Params) {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const { id } = await params;
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";

    if (!name) {
      return NextResponse.json({ error: "Nome é obrigatório" }, { status: 400 });
    }

    const updated = await db
      .update(organization)
      .set({ name })
      .where(eq(organization.id, id))
      .returning();
    if (updated.length === 0) {
      return NextResponse.json({ error: "Organização não encontrada" }, { status: 404 });
    }

    return NextResponse.json({
      organization: { id: updated[0].id, name: updated[0].name, slug: updated[0].slug },
    });
  } catch (error) {
    console.error("Erro ao renomear organização:", error);
    return NextResponse.json({ error: "Erro ao renomear organização" }, { status: 500 });
  }
}

/** Exclui a organização (membros, endereços e tarjetas vão em cascata). */
export async function DELETE(_request: Request, { params }: Params) {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const { id } = await params;

    const deleted = await db
      .delete(organization)
      .where(eq(organization.id, id))
      .returning({ id: organization.id });
    if (deleted.length === 0) {
      return NextResponse.json({ error: "Organização não encontrada" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro ao excluir organização:", error);
    return NextResponse.json({ error: "Erro ao excluir organização" }, { status: 500 });
  }
}
