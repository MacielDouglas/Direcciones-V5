import { eq, isNull, or, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/infrastructure/database";
import { address, card, organization, person, user } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

/** Visão geral da administração: totais globais e usuários sem organização. */
export async function GET() {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const [[orgCount], [userCount], [addressCount], [cardCount], [withoutOrgCount]] =
      await Promise.all([
        db.select({ count: sql<number>`count(*)` }).from(organization),
        db.select({ count: sql<number>`count(*)` }).from(user),
        db.select({ count: sql<number>`count(*)` }).from(address),
        db.select({ count: sql<number>`count(*)` }).from(card),
        db
          .select({ count: sql<number>`count(*)` })
          .from(user)
          .leftJoin(person, eq(person.userId, user.id))
          .where(or(isNull(person.id), isNull(person.organizationId))),
      ]);

    return NextResponse.json({
      organizations: Number(orgCount?.count ?? 0),
      users: Number(userCount?.count ?? 0),
      addresses: Number(addressCount?.count ?? 0),
      cards: Number(cardCount?.count ?? 0),
      usersWithoutOrganization: Number(withoutOrgCount?.count ?? 0),
    });
  } catch (error) {
    console.error("Erro ao carregar visão geral:", error);
    return NextResponse.json({ error: "Erro ao carregar dados" }, { status: 500 });
  }
}
