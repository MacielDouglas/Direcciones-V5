import { asc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/infrastructure/database";
import { organization, person, user } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

/** Lista todos os usuários com o vínculo atual (organização e papel). */
export async function GET() {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const rows = await db
      .select({
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
        isSuperUser: user.isSuperUser,
        createdAt: user.createdAt,
        personId: person.id,
        role: person.role,
        organizationId: person.organizationId,
        organizationName: organization.name,
      })
      .from(user)
      .leftJoin(person, eq(person.userId, user.id))
      .leftJoin(organization, eq(organization.id, person.organizationId))
      .orderBy(asc(user.name));

    return NextResponse.json({
      users: rows.map((row) => ({
        ...row,
        hasOrganization: row.organizationId !== null,
      })),
    });
  } catch (error) {
    console.error("Erro ao listar usuários:", error);
    return NextResponse.json({ error: "Erro ao carregar usuários" }, { status: 500 });
  }
}
