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

    if (!foundToken.organizationId) {
      return NextResponse.json(
        { error: "Este token não permite entrar em uma organização" },
        { status: 400 },
      );
    }

    // Find or create person record for current user
    const { db } = await import("@/infrastructure/database/client");
    const { person, user } = await import("@/infrastructure/database/schema");
    const { eq } = await import("drizzle-orm");

    // Get user info
    const users = await db.select().from(user).where(eq(user.id, session.user.id)).limit(1);
    if (users.length === 0) {
      return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 });
    }

    const currentUser = users[0];

    // Check if user already has a person record
    const existingPersons = await db
      .select()
      .from(person)
      .where(eq(person.userId, session.user.id))
      .limit(1);

    let personId: string;

    if (existingPersons.length > 0) {
      // User already has a person record, update it to join new org
      const existingPerson = existingPersons[0];
      await db
        .update(person)
        .set({
          organizationId: foundToken.organizationId,
          role: foundToken.role,
          updatedAt: new Date(),
        })
        .where(eq(person.id, existingPerson.id));
      personId = existingPerson.id;
    } else {
      // Create new person record
      const newPersons = await db
        .insert(person)
        .values({
          organizationId: foundToken.organizationId,
          userId: session.user.id,
          name: currentUser.name,
          role: foundToken.role,
        })
        .returning();
      personId = newPersons[0].id;
    }

    // Mark token as used
    foundToken.markAsUsed(personId);
    await tokenService.createToken; // This is a no-op, just to satisfy the type
    const { DrizzleTokenRepository } = await import(
      "@/infrastructure/database/repositories/token.repository"
    );
    const tokenRepo = new DrizzleTokenRepository();
    await tokenRepo.save(foundToken);

    // Get organization slug
    const { organization } = await import("@/infrastructure/database/schema");
    const orgs = await db
      .select()
      .from(organization)
      .where(eq(organization.id, foundToken.organizationId))
      .limit(1);

    if (orgs.length === 0) {
      return NextResponse.json({ error: "Organização não encontrada" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      organizationSlug: orgs[0].slug,
      organizationName: orgs[0].name,
      role: foundToken.role,
    });
  } catch (error) {
    console.error("Erro ao entrar na organização:", error);
    return NextResponse.json({ error: "Erro ao processar" }, { status: 500 });
  }
}
