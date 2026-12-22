import { eq } from "drizzle-orm";
import { Organization } from "@/core/domains/organization/entities/organization";
import type { OrganizationRepository } from "@/core/domains/organization/repositories/organization.repository";
import { db } from "@/infrastructure/database/client";
import { organization, person } from "@/infrastructure/database/schema";

export class DrizzleOrganizationRepository implements OrganizationRepository {
  async findById(id: string): Promise<Organization | null> {
    const rows = await db.select().from(organization).where(eq(organization.id, id)).limit(1);
    if (rows.length === 0) return null;
    return Organization.fromDatabase(rows[0]);
  }

  async save(entity: Organization): Promise<Organization> {
    const rows = await db
      .insert(organization)
      .values({
        id: entity.id,
        name: entity.name,
        slug: entity.slug,
        logo: entity.logo,
        metadata: entity.metadata,
      })
      .onConflictDoUpdate({
        target: organization.id,
        set: {
          name: entity.name,
          slug: entity.slug,
          logo: entity.logo,
          metadata: entity.metadata,
        },
      })
      .returning();
    return Organization.fromDatabase(rows[0]);
  }

  async delete(id: string): Promise<void> {
    await db.delete(organization).where(eq(organization.id, id));
  }

  async findBySlug(slug: string): Promise<Organization | null> {
    const rows = await db.select().from(organization).where(eq(organization.slug, slug)).limit(1);
    if (rows.length === 0) return null;
    return Organization.fromDatabase(rows[0]);
  }

  async findAll(): Promise<Organization[]> {
    const rows = await db.select().from(organization);
    return rows.map((row) => Organization.fromDatabase(row));
  }

  async findFirst(): Promise<Organization | null> {
    const rows = await db.select().from(organization).limit(1);
    if (rows.length === 0) return null;
    return Organization.fromDatabase(rows[0]);
  }

  async findByUserId(userId: string): Promise<Organization | null> {
    const rows = await db
      .select({ organization })
      .from(organization)
      .innerJoin(person, eq(person.organizationId, organization.id))
      .where(eq(person.userId, userId))
      .limit(1);
    if (rows.length === 0) return null;
    return Organization.fromDatabase(rows[0].organization);
  }
}
