import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { TokenService } from "@/core/domains/token/services/token.service";
import { db } from "@/infrastructure/database";
import { DrizzleTokenRepository } from "@/infrastructure/database/repositories/token.repository";
import { inviteToken, person } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

const tokenService = new TokenService(new DrizzleTokenRepository());

/**
 * Gera um token de owner onboarding (INVITE sem organização).
 * Quem usar poderá criar uma organização e se tornar owner dela.
 */
export async function POST() {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    // O token exige um person como criador — cria um vínculo solto
    // para o super user caso ele ainda não pertença a nenhuma organização.
    let persons = await db
      .select({ id: person.id })
      .from(person)
      .where(eq(person.userId, guard.session.user.id))
      .limit(1);

    if (persons.length === 0) {
      persons = await db
        .insert(person)
        .values({ userId: guard.session.user.id, name: guard.session.user.name, role: "owner" })
        .returning({ id: person.id });
    }

    const token = await tokenService.createToken(persons[0].id, "owner");

    return NextResponse.json(
      { token: token.token, role: token.role, expiresAt: token.expiresAt },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro ao criar token:", error);
    return NextResponse.json({ error: "Erro ao criar token" }, { status: 500 });
  }
}

/**
 * Exclui um token (usado ou não).
 */
export async function DELETE(request: Request) {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID do token é obrigatório" }, { status: 400 });
    }

    const deleted = await db
      .delete(inviteToken)
      .where(eq(inviteToken.id, id))
      .returning({ id: inviteToken.id });

    if (deleted.length === 0) {
      return NextResponse.json({ error: "Token não encontrado" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro ao excluir token:", error);
    return NextResponse.json({ error: "Erro ao excluir token" }, { status: 500 });
  }
}
