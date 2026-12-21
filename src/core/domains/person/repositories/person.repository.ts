import type { Repository } from "@/core/shared/repositories/repository";
import type { Person } from "../entities/person";

export interface PersonRepository extends Repository<Person> {
  findByUserId(userId: string): Promise<Person | null>;
  findByOrganizationId(organizationId: string): Promise<Person[]>;
  findAdminsByOrganizationId(organizationId: string): Promise<Person[]>;
}
