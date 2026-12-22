import { asc, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/infrastructure/database";
import { address, card, organization, person } from "@/infrastructure/database/schema";
import { requireSuperUser } from "@/lib/admin-guard";

function countMap(rows: { organizationId: string | null; count: number }[]) {
  return new Map(
    rows
      .filter((row) => row.organizationId !== null)
      .map((row) => [row.organizationId as string, Number(row.count)]),
  );
}

/** Lista todas as organizações com contagem de membros, endereços e tarjetas. */
export async function GET() {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const orgs = await db.select().from(organization).orderBy(asc(organization.name));

    const [memberCounts, addressCounts, cardCounts] = await Promise.all([
      db
        .select({ organizationId: person.organizationId, count: sql<number>`count(*)` })
        .from(person)
        .groupBy(person.organizationId),
      db
        .select({ organizationId: address.organizationId, count: sql<number>`count(*)` })
        .from(address)
        .groupBy(address.organizationId),
      db
        .select({ organizationId: card.organizationId, count: sql<number>`count(*)` })
        .from(card)
        .groupBy(card.organizationId),
    ]);

    const members = countMap(memberCounts);
    const addresses = countMap(addressCounts);
    const cards = countMap(cardCounts);

    return NextResponse.json({
      organizations: orgs.map((org) => ({
        id: org.id,
        name: org.name,
        slug: org.slug,
        createdAt: org.createdAt,
        members: members.get(org.id) ?? 0,
        addresses: addresses.get(org.id) ?? 0,
        cards: cards.get(org.id) ?? 0,
      })),
    });
  } catch (error) {
    console.error("Erro ao listar organizações:", error);
    return NextResponse.json({ error: "Erro ao carregar organizações" }, { status: 500 });
  }
}

/** Cria uma organização diretamente (sem token), exclusivo de super users. */
export async function POST(request: Request) {
  const guard = await requireSuperUser();
  if (!guard.ok) return guard.response;

  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const slug = typeof body.slug === "string" ? body.slug.trim().toLowerCase() : "";

    if (!name) {
      return NextResponse.json({ error: "Nome é obrigatório" }, { status: 400 });
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return NextResponse.json(
        { error: "Slug inválido: use apenas letras minúsculas, números e hífens" },
        { status: 400 },
      );
    }

    const existing = await db
      .select({ id: organization.id })
      .from(organization)
      .where(eq(organization.slug, slug))
      .limit(1);
    if (existing.length > 0) {
      return NextResponse.json({ error: "Slug já existe" }, { status: 409 });
    }

    const created = await db
      .insert(organization)
      .values({ id: crypto.randomUUID(), name, slug })
      .returning();

    return NextResponse.json(
      {
        organization: {
          id: created[0].id,
          name: created[0].name,
          slug: created[0].slug,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro ao criar organização:", error);
    return NextResponse.json({ error: "Erro ao criar organização" }, { status: 500 });
  }
}
