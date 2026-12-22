import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/infrastructure/database";
import { inviteToken, organization, person, user } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

/** Lista todos os tokens com detalhes de uso e organização. */
export async function GET() {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const rawTokens = await db.select().from(inviteToken).orderBy(desc(inviteToken.createdAt));

    const enriched = await Promise.all(
      rawTokens.map(async (t) => {
        // Criador
        const creatorPerson = await db
          .select({ id: person.id, name: person.name, userId: person.userId })
          .from(person)
          .where(eq(person.id, t.createdByPersonId))
          .limit(1);
        const creatorUser = creatorPerson[0]?.userId
          ? await db
              .select({ email: user.email })
              .from(user)
              .where(eq(user.id, creatorPerson[0].userId))
              .limit(1)
          : [];

        // Organização (se houver)
        const org = t.organizationId
          ? await db
              .select({ name: organization.name, slug: organization.slug })
              .from(organization)
              .where(eq(organization.id, t.organizationId))
              .limit(1)
          : [];

        // Pessoa vinculada (personId - quem entrou/criou org)
        const linkedPerson = t.personId
          ? await db
              .select({ id: person.id, name: person.name, userId: person.userId })
              .from(person)
              .where(eq(person.id, t.personId))
              .limit(1)
          : [];
        const linkedUser = linkedPerson[0]?.userId
          ? await db
              .select({ email: user.email })
              .from(user)
              .where(eq(user.id, linkedPerson[0].userId))
              .limit(1)
          : [];

        // Quem usou (usedByPersonId)
        const usedByPerson = t.usedByPersonId
          ? await db
              .select({ id: person.id, name: person.name, userId: person.userId })
              .from(person)
              .where(eq(person.id, t.usedByPersonId))
              .limit(1)
          : [];
        const usedByUser = usedByPerson[0]?.userId
          ? await db
              .select({ email: user.email })
              .from(user)
              .where(eq(user.id, usedByPerson[0].userId))
              .limit(1)
          : [];

        return {
          id: t.id,
          token: t.token,
          type: t.type,
          role: t.role,
          organizationId: t.organizationId,
          organizationName: org[0]?.name ?? null,
          organizationSlug: org[0]?.slug ?? null,
          createdByPersonName: creatorPerson[0]?.name ?? null,
          createdByUserEmail: creatorUser[0]?.email ?? null,
          personId: t.personId,
          linkedPersonName: linkedPerson[0]?.name ?? null,
          linkedUserEmail: linkedUser[0]?.email ?? null,
          expiresAt: t.expiresAt,
          usedAt: t.usedAt,
          createdAt: t.createdAt,
          isExpired: new Date() > t.expiresAt,
          isUsed: t.usedAt !== null,
          usedByUserEmail: usedByUser[0]?.email ?? null,
        };
      }),
    );

    return NextResponse.json({ tokens: enriched });
  } catch (error) {
    console.error("Erro ao listar tokens:", error);
    return NextResponse.json({ error: "Erro ao carregar tokens" }, { status: 500 });
  }
}
