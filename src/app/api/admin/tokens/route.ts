import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { TokenService } from "@/core/domains/token/services/token.service";
import { db } from "@/infrastructure/database";
import { DrizzleTokenRepository } from "@/infrastructure/database/repositories/token.repository";
import { person } from "@/infrastructure/database/schema";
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
