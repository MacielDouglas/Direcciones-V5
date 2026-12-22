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
    const { token } = body;

    if (!token || typeof token !== "string" || token.length !== 9) {
      return NextResponse.json({ error: "Token inválido" }, { status: 400 });
    }

    const foundToken = await tokenService.validateToken(token.toUpperCase());

    if (!foundToken) {
      return NextResponse.json({ error: "Token inválido ou expirado" }, { status: 404 });
    }

    // Check if token creator is super user
    const { db } = await import("@/infrastructure/database/client");
    const { person, user } = await import("@/infrastructure/database/schema");
    const { eq } = await import("drizzle-orm");

    const creators = await db
      .select()
      .from(person)
      .where(eq(person.id, foundToken.createdByPersonId))
      .limit(1);

    if (creators.length === 0) {
      return NextResponse.json({ error: "Token inválido" }, { status: 404 });
    }

    const creator = creators[0];
    let isSuperUser = false;

    if (creator.userId) {
      const users = await db.select().from(user).where(eq(user.id, creator.userId)).limit(1);
      isSuperUser = users[0]?.isSuperUser ?? false;
    }

    return NextResponse.json({
      valid: true,
      type: foundToken.type,
      role: foundToken.role,
      organizationId: foundToken.organizationId,
      canCreateOrganization:
        isSuperUser && foundToken.type === "INVITE" && !foundToken.organizationId,
      canJoinOrganization: foundToken.organizationId !== null,
      expiresAt: foundToken.expiresAt,
    });
  } catch (error) {
    console.error("Erro ao validar token:", error);
    return NextResponse.json({ error: "Erro ao validar token" }, { status: 500 });
  }
}
