import type { Repository } from "@/core/shared/repositories/repository";
import type { Address } from "../entities/address";

export interface AddressRepository extends Repository<Address> {
  findAll(): Promise<Address[]>;
  findByOrganizationId(organizationId: string): Promise<Address[]>;
  findActiveByOrganizationId(organizationId: string): Promise<Address[]>;
  findPendingDeletion(organizationId: string): Promise<Address[]>;
  findByCardId(cardId: string): Promise<Address[]>;
  countByOrganizationId(organizationId: string): Promise<number>;
  countAll(): Promise<number>;
}
