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
    const { token, name, slug } = body;

    if (!token || typeof token !== "string" || token.length !== 9) {
      return NextResponse.json({ error: "Token inválido" }, { status: 400 });
    }

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Nome é obrigatório" }, { status: 400 });
    }

    if (!slug || typeof slug !== "string" || !slug.trim()) {
      return NextResponse.json({ error: "Slug é obrigatório" }, { status: 400 });
    }

    const foundToken = await tokenService.validateToken(token.toUpperCase());

    if (!foundToken) {
      return NextResponse.json({ error: "Token inválido ou expirado" }, { status: 404 });
    }

    // Check if token allows creating organization
    if (foundToken.type !== "INVITE" || foundToken.organizationId) {
      return NextResponse.json(
        { error: "Este token não permite criar uma organização" },
        { status: 400 },
      );
    }

    // Check if token creator is super user
    const { db } = await import("@/infrastructure/database/client");
    const { person, user, organization } = await import("@/infrastructure/database/schema");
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

    if (!isSuperUser) {
      return NextResponse.json(
        { error: "Apenas tokens de super users podem criar organizações" },
        { status: 403 },
      );
    }

    // Check if slug already exists
    const existingOrgs = await db
      .select()
      .from(organization)
      .where(eq(organization.slug, slug.trim().toLowerCase()))
      .limit(1);

    if (existingOrgs.length > 0) {
      return NextResponse.json({ error: "Slug já existe" }, { status: 409 });
    }

    // Create organization
    const newOrgs = await db
      .insert(organization)
      .values({
        id: crypto.randomUUID(),
        name: name.trim(),
        slug: slug.trim().toLowerCase(),
      })
      .returning();

    const newOrg = newOrgs[0];

    // Create person record for current user as owner
    const { user: userTable } = await import("@/infrastructure/database/schema");
    const users = await db
      .select()
      .from(userTable)
      .where(eq(userTable.id, session.user.id))
      .limit(1);

    if (users.length === 0) {
      return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 });
    }

    const currentUser = users[0];

    const now = new Date();
    const newPersons = await db
      .insert(person)
      .values({
        id: crypto.randomUUID(),
        organizationId: newOrg.id,
        userId: session.user.id,
        name: currentUser.name,
        role: "owner",
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    // Mark token as used
    foundToken.markAsUsed(newPersons[0].id);
    const { DrizzleTokenRepository } = await import(
      "@/infrastructure/database/repositories/token.repository"
    );
    const tokenRepo = new DrizzleTokenRepository();
    await tokenRepo.save(foundToken);

    return NextResponse.json({
      success: true,
      organizationSlug: newOrg.slug,
      organizationName: newOrg.name,
      role: "owner",
    });
  } catch (error) {
    console.error("Erro ao criar organização:", error);
    return NextResponse.json({ error: "Erro ao criar organização" }, { status: 500 });
  }
}
