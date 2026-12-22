import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/infrastructure/auth";

export async function DELETE() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const { db } = await import("@/infrastructure/database/client");
    const {
      person,
      session: sessionTable,
      account,
      user,
    } = await import("@/infrastructure/database/schema");
    const { eq } = await import("drizzle-orm");

    const userId = session.user.id;

    // Deleta dados relacionados do usuário (ordem respeita foreign keys)
    await db.delete(person).where(eq(person.userId, userId));
    await db.delete(sessionTable).where(eq(sessionTable.userId, userId));
    await db.delete(account).where(eq(account.userId, userId));
    await db.delete(user).where(eq(user.id, userId));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro ao deletar usuário:", error);
    return NextResponse.json({ error: "Erro ao deletar usuário" }, { status: 500 });
  }
}
