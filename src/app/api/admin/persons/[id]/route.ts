import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/infrastructure/database";
import { person } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

const VALID_ROLES = ["member", "admin", "owner"];

/** Altera o papel de um membro dentro da sua organização. */
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const { id } = await params;
    const body = await request.json();
    const role = typeof body.role === "string" ? body.role : "";

    if (!VALID_ROLES.includes(role)) {
      return NextResponse.json({ error: "Papel inválido" }, { status: 400 });
    }

    const updated = await db
      .update(person)
      .set({ role })
      .where(eq(person.id, id))
      .returning({ id: person.id, name: person.name, role: person.role });
    if (updated.length === 0) {
      return NextResponse.json({ error: "Membro não encontrado" }, { status: 404 });
    }

    return NextResponse.json({ person: updated[0] });
  } catch (error) {
    console.error("Erro ao alterar papel:", error);
    return NextResponse.json({ error: "Erro ao alterar papel" }, { status: 500 });
  }
}
