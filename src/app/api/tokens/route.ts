import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { TokenService } from "@/core/domains/token/services/token.service";
import { auth } from "@/infrastructure/auth";
import { DrizzleTokenRepository } from "@/infrastructure/database/repositories/token.repository";

const tokenService = new TokenService(new DrizzleTokenRepository());

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const { role, organizationId } = body;

    if (!role || !["member", "admin", "owner"].includes(role)) {
      return NextResponse.json({ error: "Role inválido" }, { status: 400 });
    }

    // Find person record for current user
    const { db } = await import("@/infrastructure/database/client");
    const { person } = await import("@/infrastructure/database/schema");
    const { eq } = await import("drizzle-orm");

    const persons = await db
      .select()
      .from(person)
      .where(eq(person.userId, session.user.id))
      .limit(1);

    if (persons.length === 0) {
      return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 });
    }

    const currentPerson = persons[0];

    // Check if user is super user or has owner/admin role
    const { user } = await import("@/infrastructure/database/schema");
    const users = await db.select().from(user).where(eq(user.id, session.user.id)).limit(1);
    const currentUser = users[0];

    const isSuperUser = currentUser?.isSuperUser ?? false;
    const personRole = currentPerson.role;

    if (!isSuperUser && personRole !== "owner" && personRole !== "admin") {
      return NextResponse.json({ error: "Sem permissão" }, { status: 403 });
    }

    // Super user can create tokens without organizationId (for creating new orgs)
    // Owner/Admin can only create tokens for their own organization
    if (!isSuperUser && !organizationId) {
      return NextResponse.json(
        { error: "Apenas super users podem criar tokens para novas organizações" },
        { status: 403 },
      );
    }

    const token = await tokenService.createToken(
      currentPerson.id,
      role,
      organizationId ?? currentPerson.organizationId,
    );

    return NextResponse.json({
      token: token.token,
      role: token.role,
      organizationId: token.organizationId,
      expiresAt: token.expiresAt,
    });
  } catch (error) {
    console.error("Erro ao criar token:", error);
    return NextResponse.json({ error: "Erro ao criar token" }, { status: 500 });
  }
}
