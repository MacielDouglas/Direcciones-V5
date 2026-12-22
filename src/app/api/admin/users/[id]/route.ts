import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/infrastructure/database";
import { user } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

/** Remove um usuário (vínculos, sessões e convites vão em cascata). */
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const { id } = await params;

    if (id === guard.session.user.id) {
      return NextResponse.json(
        { error: "Não é possível remover a sua própria conta" },
        { status: 400 },
      );
    }

    const deleted = await db.delete(user).where(eq(user.id, id)).returning({ id: user.id });
    if (deleted.length === 0) {
      return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro ao remover usuário:", error);
    return NextResponse.json({ error: "Erro ao remover usuário" }, { status: 500 });
  }
}
