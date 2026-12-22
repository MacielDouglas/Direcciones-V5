import type { Repository } from "@/core/shared/repositories/repository";
import type { Organization } from "../entities/organization";

export interface OrganizationRepository extends Repository<Organization> {
  findBySlug(slug: string): Promise<Organization | null>;
  findAll(): Promise<Organization[]>;
  findFirst(): Promise<Organization | null>;
  findByUserId(userId: string): Promise<Organization | null>;
}
