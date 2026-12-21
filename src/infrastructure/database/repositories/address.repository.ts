import { asc, count, eq } from "drizzle-orm";
import { Address } from "@/core/domains/address/entities/address";
import type { AddressRepository } from "@/core/domains/address/repositories/address.repository";
import { db } from "@/infrastructure/database/client";
import { address } from "@/infrastructure/database/schema";

export class DrizzleAddressRepository implements AddressRepository {
  async findById(id: string): Promise<Address | null> {
    const rows = await db.select().from(address).where(eq(address.id, id)).limit(1);
    if (rows.length === 0) return null;
    return Address.fromDatabase(rows[0]);
  }

  async save(entity: Address): Promise<Address> {
    const rows = await db
      .insert(address)
      .values({
        id: entity.id,
        type: entity.type,
        street: entity.street,
        number: entity.number,
        neighborhood: entity.neighborhood,
        city: entity.city,
        latitude: entity.latitude,
        longitude: entity.longitude,
        image: entity.image,
        info: entity.info,
        businessName: entity.businessName,
        active: entity.isActive,
        confirmed: entity.isConfirmed,
        organizationId: entity.organizationId,
        personChanged: entity.personChanged,
        noVisits: entity.noVisits,
        createdByPersonId: entity.createdByPersonId,
        updatedByPersonId: entity.updatedByPersonId,
        cardId: entity.cardId,
        pendingDeletion: entity.hasPendingDeletion,
        pendingDeletionAt: entity.pendingDeletionAt,
        pendingDeletionByPersonId: entity.pendingDeletionByPersonId,
        pendingDeletionReason: entity.pendingDeletionReason,
      })
      .onConflictDoUpdate({
        target: address.id,
        set: {
          type: entity.type,
          street: entity.street,
          number: entity.number,
          neighborhood: entity.neighborhood,
          city: entity.city,
          latitude: entity.latitude,
          longitude: entity.longitude,
          image: entity.image,
          info: entity.info,
          businessName: entity.businessName,
          active: entity.isActive,
          confirmed: entity.isConfirmed,
          personChanged: entity.personChanged,
          noVisits: entity.noVisits,
          updatedByPersonId: entity.updatedByPersonId,
          cardId: entity.cardId,
          pendingDeletion: entity.hasPendingDeletion,
          pendingDeletionAt: entity.pendingDeletionAt,
          pendingDeletionByPersonId: entity.pendingDeletionByPersonId,
          pendingDeletionReason: entity.pendingDeletionReason,
        },
      })
      .returning();
    return Address.fromDatabase(rows[0]);
  }

  async delete(id: string): Promise<void> {
    await db.delete(address).where(eq(address.id, id));
  }

  async findAll(): Promise<Address[]> {
    const rows = await db.select().from(address).orderBy(asc(address.street), asc(address.number));
    return rows.map((row) => Address.fromDatabase(row));
  }

  async findByOrganizationId(organizationId: string): Promise<Address[]> {
    const rows = await db.select().from(address).where(eq(address.organizationId, organizationId));
    return rows.map((row) => Address.fromDatabase(row));
  }

  async findActiveByOrganizationId(organizationId: string): Promise<Address[]> {
    const rows = await db.select().from(address).where(eq(address.organizationId, organizationId));
    return rows.filter((row) => row.active).map((row) => Address.fromDatabase(row));
  }

  async findPendingDeletion(organizationId: string): Promise<Address[]> {
    const rows = await db.select().from(address).where(eq(address.organizationId, organizationId));
    return rows.filter((row) => row.pendingDeletion).map((row) => Address.fromDatabase(row));
  }

  async findByCardId(cardId: string): Promise<Address[]> {
    const rows = await db.select().from(address).where(eq(address.cardId, cardId));
    return rows.map((row) => Address.fromDatabase(row));
  }

  async countByOrganizationId(organizationId: string): Promise<number> {
    const result = await db
      .select({ value: count() })
      .from(address)
      .where(eq(address.organizationId, organizationId));
    return result[0]?.value ?? 0;
  }

  async countAll(): Promise<number> {
    const result = await db.select({ value: count() }).from(address);
    return result[0]?.value ?? 0;
  }
}
